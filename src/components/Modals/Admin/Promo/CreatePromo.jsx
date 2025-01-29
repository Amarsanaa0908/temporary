'use client';

import { useState } from 'react';
import { Modal } from '@/ui';
import GenerateStep from './GenerateStep';
import SaveStep from './SaveStep';

const CreatePromo = ({ open, setIsLoading, setOpen }) => {
  const [section, setSection] = useState('generate');
  const [generateType, setGenerateType] = useState('');
  const [generating, setGenerating] = useState(false);
  const [codes, setCodes] = useState([]);
  const [firstInfos, setFirstInfos] = useState({});

  const onClose = () => {
    setSection('generate');

    setFirstInfos({});
    setOpen(false);
  };

  return (
    <Modal
      width={480}
      title={`Промо код нэмэх (Алхам ${section === 'generate' ? 1 : 2})`}
      open={open}
      onClose={generating || onClose}
    >
      {section === 'generate' ? (
        <GenerateStep
          generateType={generateType}
          initialInfos={firstInfos}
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
          generateType={generateType}
          codes={codes}
          firstInfos={firstInfos}
          setIsLoading={setIsLoading}
          onCloseModal={onClose}
          setSection={setSection}
        />
      )}
    </Modal>
  );
};

export default CreatePromo;
