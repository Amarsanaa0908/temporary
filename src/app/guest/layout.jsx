import { GuestProvider } from '@/context/GuestContext';

export default function Layout({ children }) {
  return <GuestProvider>{children}</GuestProvider>;
}
