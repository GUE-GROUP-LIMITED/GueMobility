import { Box } from '@mui/material';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export default function PlatformRoadmapChart({ data }) {
  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(32,57,74,0.16)" />
          <XAxis dataKey="phase" stroke="rgba(31,52,64,0.8)" />
          <YAxis stroke="rgba(31,52,64,0.8)" />
          <Tooltip
            contentStyle={{
              background: '#ffffff',
              border: '1px solid rgba(47,111,159,0.25)',
              color: '#1f3440',
            }}
          />
          <Legend />
          <Area type="monotone" dataKey="mobility" stroke="#2f6f9f" fill="rgba(47,111,159,0.24)" strokeWidth={2.5} name="Mobility Track" />
          <Area type="monotone" dataKey="energy" stroke="#e39d3e" fill="rgba(227,157,62,0.24)" strokeWidth={2.5} name="Energy Track" />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
}
