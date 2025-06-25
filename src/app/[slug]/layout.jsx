import { BookingProvider } from '@/context/BookingContext';

export async function generateMetadata({ params }) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  try {
    const res = await fetch(`${API_URL}/guest/detail?id=${params.slug}`);
    const _data = await res.json();

    if (_data?.status) {
      const { data } = _data;

      return {
        title: data?.name ?? 'Зочин',
        description: data?.introduction ?? '',
      };
    }
  } catch (e) {
    console.error('Metadata fetch error:', e);
  }

  return {
    title: '...',
    description: '',
  };
}

export default function Layout({ children, params }) {
  return <BookingProvider orgName={params?.slug}>{children}</BookingProvider>;
}
