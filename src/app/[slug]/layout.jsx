import { BookingProvider } from '@/context/BookingContext';

export default function Layout({ children, params }) {
  return <BookingProvider orgName={params?.slug}>{children}</BookingProvider>;
}
