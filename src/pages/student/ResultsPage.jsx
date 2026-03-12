import { useState } from 'react'; 
import Layout from '../../components/common/Layout';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { getItem, KEYS } from '../../utils/storage';
import { gradeScale } from '../../data/indianData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download, Award, BookOpen, TrendingUp } from 'lucide-react';

const ResultsPage = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const grades = getItem(KEYS.GRADES).filter(g => g.studentId === user?.id);
  const semesters = [...new Set(grades.map(g => `${g.semester} (${g.year})`))];
  const [selectedSem, setSelectedSem] = useState(semesters[0] || '');

  const currentGrade = grades.find(g => `${g.semester} (${g.year})` === selectedSem);
  const results = currentGrade?.results || [];

  // Calculate CGPA
  const totalCredits = results.reduce((sum, r) => sum + r.credits, 0);
  const totalGradePoints = results.reduce((sum, r) => {
    const scale = gradeScale.find(g => g.grade === r.grade);
    return sum + (scale?.points || 0) * r.credits;
  }, 0);
  const sgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : 0;

  // Chart data
  const chartData = results.map(r => ({
    name: r.subjectCode,
    marks: r.total,
    max: r.max,
    percentage: Math.round((r.total / r.max) * 100),
  }));

  const gradeColors = {
    'O': '#065f46',
    'A+': '#10b981',
    'A': '#3b82f6',
    'B+': '#f59e0b',
    'B': '#f97316',
    'C': '#ef4444',
    'F': '#991b1b',
  };

  const gradeBgColors = {
    'O': '#d1fae5',
    'A+': '#d1fae5',
    'A': '#dbeafe',
    'B+': '#fef3c7',
    'B': '#ffedd5',
    'C': '#fee2e2',
    'F': '#fee2e2',
  };

  const barColors = ['#0f3460', '#e94560', '#f5a623', '#10b981', '#6366f1', '#ec4899', '#14b8a6', '#f97316'];

  const handleDownload = () => {
    addToast('Marksheet downloaded successfully!', 'success');
  };

  return (
    <Layout title="Results" subtitle="View your academic results">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">🏆 My Results</h2>
          <button className="btn btn-primary" onClick={handleDownload}>
            <Download size={16} /> Download Marksheet
          </button>
        </div>

        {/* Semester Selector */}
        <div className="card" style={{ padding: '20px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '250px', marginBottom: 0 }}>
              <label className="form-label">Select Semester</label>
              <select className="form-select" value={selectedSem} onChange={e => setSelectedSem(e.target.value)}>
                {semesters.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ textAlign: 'center', padding: '10px 20px', background: 'var(--bg)', borderRadius: '10px' }}>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>{sgpa}</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-light)', fontWeight: 600 }}>SGPA</p>
              </div>
              <div style={{ textAlign: 'center', padding: '10px 20px', background: 'var(--bg)', borderRadius: '10px' }}>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold)' }}>{totalCredits}</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-light)', fontWeight: 600 }}>Credits</p>
              </div>
              <div style={{ textAlign: 'center', padding: '10px 20px', background: 'var(--bg)', borderRadius: '10px' }}>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--success)' }}>{user?.cgpa || '—'}</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-light)', fontWeight: 600 }}>CGPA</p>
              </div>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="card" style={{ padding: '60px', textAlign: 'center' }}>
            <Award size={48} style={{ color: 'var(--text-light)', margin: '0 auto 12px', opacity: 0.4 }} />
            <h3 style={{ color: 'var(--text-light)', fontWeight: 600 }}>No results available for this semester</h3>
          </div>
        ) : (
          <>
            {/* Results Table */}
            <div className="table-container animate-fade-in" style={{ marginBottom: '24px' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Subject Code</th>
                    <th>Subject Name</th>
                    <th style={{ textAlign: 'center' }}>Internal (/40)</th>
                    <th style={{ textAlign: 'center' }}>External (/80)</th>
                    <th style={{ textAlign: 'center' }}>Total (/120)</th>
                    <th style={{ textAlign: 'center' }}>Grade</th>
                    <th style={{ textAlign: 'center' }}>Credits</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, idx) => (
                    <tr key={idx}>
                      <td><span className="badge badge-primary">{r.subjectCode}</span></td>
                      <td style={{ fontWeight: 600, fontSize: '0.88rem' }}>{r.subjectName}</td>
                      <td style={{ textAlign: 'center', fontWeight: 600 }}>{r.internal}</td>
                      <td style={{ textAlign: 'center', fontWeight: 600 }}>{r.external}</td>
                      <td style={{ textAlign: 'center' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--primary)' }}>{r.total}</span>
                        <span style={{ color: 'var(--text-light)', fontSize: '0.75rem' }}>/{r.max}</span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="badge" style={{
                          background: gradeBgColors[r.grade] || '#e5e7eb',
                          color: gradeColors[r.grade] || '#6b7280',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          padding: '4px 14px',
                        }}>
                          {r.grade}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center', fontWeight: 600 }}>{r.credits}</td>
                    </tr>
                  ))}
                  {/* Total Row */}
                  <tr style={{ background: 'var(--bg)' }}>
                    <td colSpan={4} style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      SGPA: {sgpa} | Grade Points: {totalGradePoints}
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 700 }}>{results.reduce((s, r) => s + r.total, 0)}</td>
                    <td></td>
                    <td style={{ textAlign: 'center', fontWeight: 700 }}>{totalCredits}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Performance Chart */}
            <div className="grid-60-40">
              <div className="card animate-fade-in" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px' }}>📊 Subject-wise Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-light)' }} />
                    <YAxis domain={[0, 120]} tick={{ fontSize: 11, fill: 'var(--text-light)' }} />
                    <Tooltip
                      contentStyle={{ borderRadius: '10px', border: '1px solid var(--border)', fontSize: '0.8rem' }}
                      formatter={(value, name) => [value, name === 'marks' ? 'Total Marks' : name]}
                    />
                    <Bar dataKey="marks" name="Marks" radius={[6, 6, 0, 0]}>
                      {chartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Grade Scale */}
              <div className="card animate-fade-in" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>📋 Grade Scale</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {gradeScale.map(g => (
                    <div key={g.grade} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'var(--bg)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="badge" style={{
                          background: gradeBgColors[g.grade] || '#e5e7eb',
                          color: gradeColors[g.grade] || '#6b7280',
                          fontWeight: 700,
                          minWidth: '32px',
                          textAlign: 'center',
                        }}>
                          {g.grade}
                        </span>
                        <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{g.label}</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>≥{g.minMarks}%</span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--primary)', marginLeft: '8px' }}>GP: {g.points}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default ResultsPage;
