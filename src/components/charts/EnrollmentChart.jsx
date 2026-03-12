import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EnrollmentChart = ({ data }) => {
  return (
    <div className="card" style={{ padding: '20px' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text)' }}>
        Monthly Enrollment Trend
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-light)' }} />
          <YAxis tick={{ fontSize: 12, fill: 'var(--text-light)' }} />
          <Tooltip
            contentStyle={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              fontSize: '0.8rem',
            }}
          />
          <Line
            type="monotone"
            dataKey="students"
            name="Students"
            stroke="var(--primary)"
            strokeWidth={3}
            dot={{ fill: 'var(--primary)', r: 4 }}
            activeDot={{ r: 6, fill: 'var(--accent)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EnrollmentChart;
