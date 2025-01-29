import { Modal, Tabs } from '@/ui';
import Amount from '@/components/Admin/Package/Amount';
import Sale from '@/components/Admin/Package/Sale';

const Setting = ({ selectedPack, open, setSettingLoading, setOpen }) => {
  const TAB_DATAS = [
    {
      title: 'Үнэ',
      content: (
        <Amount
          info={selectedPack}
          setIsLoading={setSettingLoading}
          setOpen={setOpen}
        />
      ),
    },
    {
      title: 'Хямдрал',
      content: (
        <Sale
          info={selectedPack}
          setIsLoading={setSettingLoading}
          setOpen={setOpen}
        />
      ),
    },
  ];

  return (
    <Modal
      width={480}
      title='Багц тохируулах!!!!!!'
      open={open}
      onClose={() => setOpen(false)}
    >
      <Tabs tabs={TAB_DATAS} />
    </Modal>
  );
};

export default Setting;
