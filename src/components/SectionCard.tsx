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
  const imagePath = `/images/${img}`;

  return (
    <Card className="shadow-sm m-auto" style={{ width: '18rem' }}>
      <Card.Img 
        variant="top" 
        src={imagePath} 
        alt={title} 
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column text-center">
        <Card.Title className="mb-3 text-nowrap overflow-hidden text-truncate" title={title}>{title}</Card.Title>
        <Card.Text className="mb-4 text-muted">{desc}</Card.Text>
        <Link to={link} className="btn btn-primary mt-auto w-100">
          Visit
        </Link>
      </Card.Body>
    </Card>
  );
}

export default SectionCard;