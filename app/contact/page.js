import { Breadcrumb } from 'antd';

export default function Contact() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Breadcrumb items={[{ title: 'Home', href: '/' }, { title: 'Contact' }]} />
      <h1>Contact Us</h1>
      <p>This is the contact page.</p>
    </div>
  );
}
