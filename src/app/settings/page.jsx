import { Suspense } from 'react';
import Settings from './Settings';

const title = 'Байгууллагын тохиргоо';
export const metadata = { title };

const SettingsPage = () => {
  return (
    <Suspense>
      <Settings title={title} />
    </Suspense>
  );
};

export default SettingsPage;
