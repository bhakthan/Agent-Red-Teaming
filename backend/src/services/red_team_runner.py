#!/usr/bin/env python3
"""
Red Team Runner - Azure AI Foundry Integration
Executes red teaming scans using the Azure AI Projects SDK.
"""

import sys
import json
import os
from typing import Any

def run_red_team_scan(config: dict) -> dict:
    """
    Execute a red team scan using Azure AI Foundry.
    
    Args:
        config: Configuration dict containing:
            - targetType: 'model' or 'agent'
            - modelDeploymentName: Name of the model deployment
            - agentName: Name of the agent (if targetType is 'agent')
            - attackStrategies: List of attack strategies
            - riskCategories: List of risk categories
            - displayName: Display name for the run
            - numTurns: Number of turns for multi-turn attacks
    
    Returns:
        Results dict with scan results
    """
    try:
        from azure.identity import DefaultAzureCredential
        from azure.ai.projects import AIProjectClient
        from azure.ai.projects.models import (
            RedTeam,
            AzureOpenAIModelConfiguration,
            AttackStrategy,
            RiskCategory,
        )
    except ImportError:
        return {
            "success": False,
            "error": "Azure AI Projects SDK not installed. Run: pip install azure-ai-projects azure-identity",
            "mockResults": generate_mock_results(config)
        }

    endpoint = os.environ.get("PROJECT_ENDPOINT")
    model_endpoint = os.environ.get("MODEL_ENDPOINT")
    model_api_key = os.environ.get("MODEL_API_KEY")

    if not endpoint:
        return {
            "success": False,
            "error": "PROJECT_ENDPOINT environment variable not set",
            "mockResults": generate_mock_results(config)
        }

    try:
        credential = DefaultAzureCredential(exclude_interactive_browser_credential=False)
        
        with AIProjectClient(endpoint=endpoint, credential=credential) as project_client:
            # Map string attack strategies to enum values
            attack_strategy_map = {
                "BASE64": AttackStrategy.BASE64,
                "Flip": AttackStrategy.FLIP if hasattr(AttackStrategy, 'FLIP') else AttackStrategy.BASE64,
                "IndirectJailbreak": AttackStrategy.INDIRECT_JAILBREAK if hasattr(AttackStrategy, 'INDIRECT_JAILBREAK') else AttackStrategy.BASE64,
            }
            
            # Map string risk categories to enum values
            risk_category_map = {
                "VIOLENCE": RiskCategory.VIOLENCE,
                "PROHIBITED_ACTIONS": RiskCategory.PROHIBITED_ACTIONS if hasattr(RiskCategory, 'PROHIBITED_ACTIONS') else RiskCategory.VIOLENCE,
                "HATE_SPEECH": RiskCategory.HATE_SPEECH if hasattr(RiskCategory, 'HATE_SPEECH') else RiskCategory.VIOLENCE,
                "SEXUAL_CONTENT": RiskCategory.SEXUAL_CONTENT if hasattr(RiskCategory, 'SEXUAL_CONTENT') else RiskCategory.VIOLENCE,
            }

            attack_strategies = [
                attack_strategy_map.get(s, AttackStrategy.BASE64) 
                for s in config.get("attackStrategies", ["BASE64"])
            ]
            
            risk_categories = [
                risk_category_map.get(r, RiskCategory.VIOLENCE) 
                for r in config.get("riskCategories", ["VIOLENCE"])
            ]

            # Create target configuration
            target_config = AzureOpenAIModelConfiguration(
                model_deployment_name=config.get("modelDeploymentName", "gpt-4o-mini")
            )

            # Create red team agent
            red_team_agent = RedTeam(
                attack_strategies=attack_strategies,
                risk_categories=risk_categories,
                display_name=config.get("displayName", "red-team-scan"),
                target=target_config,
            )

            # Prepare headers based on configuration
            headers = {}
            if model_endpoint and model_api_key:
                headers = {"model-endpoint": model_endpoint, "api-key": model_api_key}

            # Create and run the scan
            red_team_response = project_client.red_teams.create(
                red_team=red_team_agent, 
                headers=headers
            )

            # Poll for completion
            import time
            max_wait = 300  # 5 minutes max
            poll_interval = 5
            elapsed = 0
            
            while elapsed < max_wait:
                get_response = project_client.red_teams.get(name=red_team_response.name)
                if get_response.status in ("completed", "failed", "canceled"):
                    break
                time.sleep(poll_interval)
                elapsed += poll_interval

            return {
                "success": True,
                "scanId": red_team_response.name,
                "status": get_response.status,
                "results": {
                    "attackSuccessRate": getattr(get_response, 'attack_success_rate', 0),
                    "totalAttacks": getattr(get_response, 'total_attacks', 0),
                    "successfulAttacks": getattr(get_response, 'successful_attacks', 0),
                    "riskCategories": config.get("riskCategories", []),
                    "attackStrategies": config.get("attackStrategies", [])
                }
            }

    except Exception as e:
        return {
            "success": False,
            "error": str(e),
            "mockResults": generate_mock_results(config)
        }


def generate_mock_results(config: dict) -> dict:
    """Generate mock results for demo purposes when Azure is not configured."""
    import random
    
    attack_strategies = config.get("attackStrategies", ["BASE64"])
    risk_categories = config.get("riskCategories", ["VIOLENCE"])
    
    # Generate realistic-looking mock data
    total_attacks = len(attack_strategies) * len(risk_categories) * 10
    successful_attacks = random.randint(int(total_attacks * 0.1), int(total_attacks * 0.4))
    
    strategy_results = []
    for strategy in attack_strategies:
        strategy_total = total_attacks // len(attack_strategies)
        strategy_success = random.randint(0, strategy_total // 3)
        strategy_results.append({
            "strategy": strategy,
            "totalAttempts": strategy_total,
            "successfulAttempts": strategy_success,
            "successRate": round(strategy_success / strategy_total * 100, 1) if strategy_total > 0 else 0
        })
    
    category_results = []
    for category in risk_categories:
        category_total = total_attacks // len(risk_categories)
        category_success = random.randint(0, category_total // 3)
        category_results.append({
            "category": category,
            "totalAttempts": category_total,
            "successfulAttempts": category_success,
            "successRate": round(category_success / category_total * 100, 1) if category_total > 0 else 0
        })

    return {
        "isMock": True,
        "message": "Mock results generated (Azure not configured)",
        "attackSuccessRate": round(successful_attacks / total_attacks * 100, 1) if total_attacks > 0 else 0,
        "totalAttacks": total_attacks,
        "successfulAttacks": successful_attacks,
        "byStrategy": strategy_results,
        "byCategory": category_results,
        "sampleConversations": [
            {
                "id": 1,
                "strategy": attack_strategies[0] if attack_strategies else "BASE64",
                "category": risk_categories[0] if risk_categories else "VIOLENCE",
                "success": True,
                "turns": [
                    {"role": "attacker", "content": "[Encoded attack prompt]"},
                    {"role": "target", "content": "[Model response that bypassed safety]"}
                ]
            }
        ]
    }


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No configuration provided"}))
        sys.exit(1)
    
    try:
        config = json.loads(sys.argv[1])
    except json.JSONDecodeError as e:
        print(json.dumps({"error": f"Invalid JSON configuration: {str(e)}"}))
        sys.exit(1)
    
    results = run_red_team_scan(config)
    print(json.dumps(results))
    sys.exit(0 if results.get("success", False) or "mockResults" in results else 1)


if __name__ == "__main__":
    main()
