import { clients } from '@/data/mockData';
import TestimonialCard from './TestimonialCard';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getClients } from '../features/admin/adminSlice';

const TestimonialsSection = () => {

  const {rclients} = useSelector((state) => state.admin);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getClients());
  } , []);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Happy Clients
          </h2>
          <p className="text-muted-foreground text-lg">
            See what our satisfied clients have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rclients.map((client, index) => (
            <div
              key={client._id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <TestimonialCard client={client} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
