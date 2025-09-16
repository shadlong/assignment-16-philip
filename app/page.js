import { Breadcrumb } from 'antd';

export default function Home() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Breadcrumb items={[{ title: 'Home' }]} />
      <h1>Welcome to Home</h1>
      <p>This is the home page.</p>
    </div>
  );
}
