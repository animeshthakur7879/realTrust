import { Quote } from 'lucide-react';

const TestimonialCard = ({ client }) => {
  return (
    <div className="bg-card rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
      <Quote className="w-10 h-10 text-accent/30 mb-4" />
      <p className="text-foreground leading-relaxed flex-1 mb-6">
        "{client.description}"
      </p>
      <div className="flex items-center gap-4">
        <img
          src={client.imageUrl}
          alt={client.name}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-accent/20"
        />
        <div>
          <h4 className="font-display font-bold text-foreground">
            {client.name}
          </h4>
          
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
