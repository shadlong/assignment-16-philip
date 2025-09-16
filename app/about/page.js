import { Breadcrumb } from 'antd';

export default function About() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Breadcrumb items={[{ title: 'Home', href: '/' }, { title: 'About' }]} />
      <h1>About Us</h1>
      <p>This is the about page.</p>
    </div>
  );
}
