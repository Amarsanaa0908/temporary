'use client';

import { useState } from 'react';
import { Modal } from '@/ui';
import GenerateStep from './GenerateStep';
import SaveStep from './SaveStep';

const ActionPromo = ({ type, data, open, setIsLoading, setOpen }) => {
  const [section, setSection] = useState('generate');
  const [generateType, setGenerateType] = useState('');
  const [generating, setGenerating] = useState(false);
  const [codes, setCodes] = useState([]);
  const [firstInfos, setFirstInfos] = useState();

  const onClose = () => {
    setSection('generate');
    setOpen(false);
  };

  return (
    <Modal
      title={`Промо код ${type}`}
      open={open}
      scrolling
      onClose={generating || onClose}
    >
      {section === 'generate' ? (
        <GenerateStep
          shownModal={open}
          data={data}
          generateType={generateType}
          generating={generating}
          onCloseModal={onClose}
          setSection={setSection}
          setGenerateType={setGenerateType}
          setGenerating={setGenerating}
          setCodes={setCodes}
          setFirstInfos={setFirstInfos}
        />
      ) : (
        <SaveStep
          shownModal={open}
          data={data}
          generateType={generateType}
          codes={codes}
          firstInfos={firstInfos}
          setIsLoading={setIsLoading}
          setSection={setSection}
          onCloseModal={onClose}
        />
      )}
    </Modal>
  );
};

export default ActionPromo;
