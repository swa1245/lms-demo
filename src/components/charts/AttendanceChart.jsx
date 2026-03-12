import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AttendanceChart = ({ data }) => {
  return (
    <div className="card" style={{ padding: '20px' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text)' }}>
        Weekly Attendance by Department
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--text-light)' }} />
          <YAxis tick={{ fontSize: 12, fill: 'var(--text-light)' }} domain={[60, 100]} unit="%" />
          <Tooltip
            contentStyle={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              fontSize: '0.8rem',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
          <Bar dataKey="CS" name="Computer Science" fill="#0f3460" radius={[4, 4, 0, 0]} />
          <Bar dataKey="IT" name="Info Tech" fill="#e94560" radius={[4, 4, 0, 0]} />
          <Bar dataKey="EC" name="Electronics" fill="#f5a623" radius={[4, 4, 0, 0]} />
          <Bar dataKey="ME" name="Mechanical" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;
