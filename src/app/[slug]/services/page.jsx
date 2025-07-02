import ServiceItems from '@/components/Booking/ServiceItems';
import BookingLayout from '@/layouts/BookingLayout';

const Services = () => {
  return (
    <BookingLayout
      title='Үйлчилгээ сонгох'
      nextPage='time'
    >
      <ServiceItems onOrder />
    </BookingLayout>
  );
};

export default Services;
