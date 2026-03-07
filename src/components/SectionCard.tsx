import React from 'react';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

interface SectionCardProps {
  title: string;
  desc: string;
  img: string;
  link: string;
}

function SectionCard({ title, desc, img, link }: SectionCardProps) {
  // التحقق مما إذا كانت الصورة رابطاً خارجياً أم ملفاً محلياً
  const imagePath = img.startsWith('http') ? img : `/images/${img}`;

  // دالة للتعامل مع خطأ تحميل الصورة
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"; // صورة تقنية بديلة
  };

  return (
    <Card className="shadow-sm m-auto border-0 overflow-hidden" style={{ width: '18rem', borderRadius: '15px' }}>
      <Card.Img 
        variant="top" 
        src={imagePath} 
        alt={title} 
        onError={handleImageError}
        style={{ height: '200px', objectFit: 'cover', transition: 'transform 0.3s' }}
        className="hover-zoom"
      />
      <Card.Body className="d-flex flex-column text-center bg-white">
        <Card.Title className="fw-bold mb-2 text-dark text-nowrap overflow-hidden text-truncate" title={title}>
          {title}
        </Card.Title>
        <Card.Text className="small text-muted mb-4" style={{ height: '3rem', overflow: 'hidden' }}>
          {desc}
        </Card.Text>
        <Link to={link} className="btn btn-primary mt-auto w-100 rounded-pill shadow-sm py-2" style={{ fontWeight: '500' }}>
          Explore Now
        </Link>
      </Card.Body>
    </Card>
  );
}

export default SectionCard;