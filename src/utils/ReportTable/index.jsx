import { useState } from 'react';
import { Table } from '@/ui';
import Filters from './Filters';

const ReportTable = ({
  urlType = '',
  filters = [],
  columns,
  topType,
  excelName,
  setTopType,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [data, setData] = useState([]);

  return (
    <div className='flex flex-col gap-4.5'>
      <Filters
        urlType={urlType}
        filters={filters}
        topType={topType}
        excelName={excelName}
        setIsValid={setIsValid}
        setIsLoading={setIsLoading}
        fetchData={setData}
        setTopType={setTopType}
      />

      {isValid ? (
        <Table
          data={data}
          columns={columns}
          refresh={isLoading}
          noFilter
        />
      ) : (
        <center>
          <b className='text-red-500 font-medium'>Талбаруудыг бөглөнө үү</b>
          <p className='text-red-400 text-sm'>
            (* тэмдэгтэй талбарыг заавал бөглөнө үү)
          </p>
        </center>
      )}
    </div>
  );
};

export default ReportTable;
