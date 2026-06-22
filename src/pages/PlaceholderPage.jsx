import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import Button from '../components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export default function PlaceholderPage({ title }) {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>{title}</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>This section is coming soon.</p>
        <Button variant="outline" icon={<ArrowLeft size={16} />} onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    </DashboardLayout>
  )
}
