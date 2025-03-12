'use client';

import ReactDOM from 'react-dom/client';
import {
  TbAlertTriangleFilled,
  TbBan,
  TbCircleCheckFilled,
} from 'react-icons/tb';
import { createUUID } from '@/lib/helper';
import { RawModal } from './RawModal';

const INITIAL_Z_INDEX = 60;
const INITIAL_WIDTH = 400;

const Modal = ({
  zIndex = INITIAL_Z_INDEX,
  width = INITIAL_WIDTH,
  title = '',
  open = false,
  okText = 'Хадгалах',
  cancelText = 'Болих',
  isLoading = false,
  noCloseIcon = false,
  titleLeft = false,
  widthFit = false,
  noPadding = false,
  enableForm = false,
  onOK,
  onCancel,
  onClose,
  children,
}) => (
  <RawModal
    zIndex={zIndex}
    width={width}
    title={title}
    open={open}
    okText={okText}
    cancelText={cancelText}
    isLoading={isLoading}
    noCloseIcon={noCloseIcon}
    titleLeft={titleLeft}
    widthFit={widthFit}
    noPadding={noPadding}
    enableForm={enableForm}
    onOK={onOK}
    onCancel={onCancel}
    onClose={onClose}
  >
    {children}
  </RawModal>
);

// Глобал функц үүсгэх
let msgContainers = {}; // message-уудын контейнерүүдийн хадгалалт
let roots = {}; // message-уудын root-уудын хадгалалт

const showMessage = ({
  id,
  zIndex,
  width,
  icon,
  title,
  content,
  yesText,
  noText,
  confirmModal = false,
  warningModal = false,
  errorModal = false,
  widthFit = false,
  hideNoButton = false,
  yesOnClick,
  noOnClick,
}) => {
  if (!msgContainers[id]) {
    // Контейнер үүсгэх
    const parent = document.getElementById('timex_modal');

    msgContainers[id] = document.createElement('div');
    parent.appendChild(msgContainers[id]);

    // createRoot нэг удаа ашиглах
    roots[id] = ReactDOM.createRoot(msgContainers[id]);
  }

  const noHandler = () => {
    if (noOnClick) {
      noOnClick(id);
    } else {
      hideMessage(id);
    }
  };

  // root.render ашиглан модал рендэрлэх
  roots[id].render(
    <RawModal
      zIndex={zIndex}
      width={width}
      icon={icon}
      title={title}
      open={true}
      okText={yesText}
      cancelText={noText}
      confirmModal={confirmModal}
      warningModal={warningModal}
      errorModal={errorModal}
      noCloseIcon
      titleLeft
      widthFit={widthFit}
      onOK={() => yesOnClick(id)}
      onCancel={hideNoButton ? null : noHandler}
    >
      {content}
    </RawModal>
  );
};

const hideMessage = (id) => {
  if (roots[id] && msgContainers[id]) {
    // Модал хаах үед root.unmount()
    roots[id].unmount();
    msgContainers[id] = null;
  }
};

// Modal объектын дотор confirm, warning, error, hide функцүүдийг оруулна
Modal.confirm = ({
  id,
  zIndex = INITIAL_Z_INDEX,
  width = INITIAL_WIDTH,
  icon = (
    <TbCircleCheckFilled
      color='limegreen'
      size={28}
    />
  ),
  title = 'Амжилттай',
  content = '',
  yesText = 'Ойлголоо',
  widthFit = false,
  hideNoButton = true,
  yesOnClick,
}) => {
  const ID = `confirm_${createUUID()}`;

  showMessage({
    id: id ? id : ID,
    zIndex,
    width,
    icon,
    title,
    content,
    yesText,
    confirmModal: true,
    widthFit,
    hideNoButton,
    yesOnClick,
  });
};

Modal.warning = ({
  id,
  zIndex = INITIAL_Z_INDEX,
  width = INITIAL_WIDTH,
  icon = (
    <TbAlertTriangleFilled
      color='orange'
      size={28}
    />
  ),
  title = 'Анхааруулга',
  content = '',
  yesText = 'Тийм',
  noText = 'Үгүй',
  widthFit = false,
  hideNoButton = false,
  yesOnClick,
  noOnClick,
}) => {
  const ID = `warning_${createUUID()}`;

  showMessage({
    id: id ? id : ID,
    zIndex,
    width,
    icon,
    title,
    content,
    yesText,
    noText,
    warningModal: true,
    widthFit,
    hideNoButton,
    yesOnClick,
    noOnClick,
  });
};

Modal.error = ({
  id,
  zIndex = INITIAL_Z_INDEX,
  width = INITIAL_WIDTH,
  icon = (
    <TbBan
      color='red'
      size={24}
    />
  ),
  title = 'Алдаа',
  content = '',
  yesText = 'Ойлголоо',
  noText = 'Хаах',
  widthFit = false,
  hideNoButton = true,
  yesOnClick,
}) => {
  const ID = `error_${createUUID()}`;

  showMessage({
    id: id ? id : ID,
    zIndex,
    width,
    icon,
    title,
    content,
    yesText,
    noText,
    errorModal: true,
    widthFit,
    hideNoButton,
    yesOnClick,
  });
};

Modal.hide = (id) => hideMessage(id);

export default Modal;
