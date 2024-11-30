import { Drawer } from '@/ui';

const CreateDrawer = ({ open, setOpen }) => {
  return (
    <Drawer
      title='Захиалгын дэлгэрэнгүй'
      open={open}
      onClose={() => setOpen(false)}
    >
      <div className='h-[800px]'>Hello World</div>
    </Drawer>
  );
};

export default CreateDrawer;
