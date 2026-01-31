import { useParams, Navigate } from 'react-router-dom';
import { useChallenge } from '../hooks/useApi';
import { LessonDetail } from '../components/LessonDetail';

export function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const lessonId = parseInt(id || '0', 10);
  
  const { data: challenge, isLoading, error } = useChallenge(lessonId);

  if (!id || lessonId <= 0) {
    return <Navigate to="/lesson/1" replace />;
  }

  if (isLoading) {
    return (
      <div style={{ padding: '32px', textAlign: 'center' }}>
        <p>Loading challenge...</p>
      </div>
    );
  }

  if (error || !challenge) {
    return (
      <div style={{ padding: '32px', textAlign: 'center' }}>
        <h2>Challenge not found</h2>
        <p>The challenge with ID {lessonId} does not exist.</p>
      </div>
    );
  }

  return <LessonDetail challenge={challenge} />;
}
