'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  DatePicker,
  FormElement,
  Modal,
  Photo,
  Select,
  SelectTimes,
} from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';

const schema = (typeCode) =>
  Yup.object().shape({
    employeeId: Yup.string().required('Ажилтнаа сонгоно уу'),
    toDate: Yup.lazy((value) =>
      Array.isArray(value)
        ? Yup.array()
            .required('Хамрах хугацаагаа сонгоно уу')
            .min(2, 'Хамрах хугацаагаа бүрэн оруулна уу')
        : Yup.string().required('Хамрах хугацаагаа сонгоно уу')
    ),
    dayCode: Yup.string().required('Өдрөө сонгоно уу'),
    typeCode: Yup.string().required('Амралтын төрөлөө сонгоно уу'),
    startTime:
      typeCode === 'VACATION_TYPE_HOUR'
        ? Yup.string().required('Эхлэх цагаа сонгоно уу')
        : null,
    endTime:
      typeCode === 'VACATION_TYPE_HOUR'
        ? Yup.string().required('Дуусах цагаа сонгоно уу')
        : null,
  });

const ActionEmpVacation = ({ data, type, open, setIsLoading, setOpen }) => {
  const [employeeList, setEmployeeList] = useState([]);
  const [dayList, setDayList] = useState([]);
  const [vacationTypes, setVacationTypes] = useState([]);
  const [choseType, setChoseType] = useState('');

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(choseType)),
  });

  useEffect(() => {
    if (open) {
      reset(data);
    } else {
      reset({});
    }
  }, [open, data, reset]);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.employee}/list`).then((res) => {
        if (res?.items?.length > 0) {
          setEmployeeList(res.items);
        }
      });

      callGet(`${apiList.ref}filters=["parent_code","WEEKDAYS_VACATION"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;
            const _options = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setDayList(_options);
          }
        }
      );

      callGet(`${apiList.ref}filters=["parent_code","VACATION_TYPE"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;
            const _options = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setVacationTypes(_options);
          }
        }
      );
    }
  }, [open]);

  const getEmployeeOptions = () => {
    const options = [];

    if (employeeList.length > 0) {
      employeeList.map((item) =>
        options.push({
          value: item.id,
          label: (
            <div className='flex items-center gap-2'>
              <Photo
                width={20}
                height={20}
                image={item?.profileImg}
                avatar
              />

              <p>{item?.nickname}</p>
            </div>
          ),
        })
      );
    }

    return options;
  };

  const typeOnChange = (selected, onChange) => {
    onChange(selected && selected.value);
    setChoseType(selected && selected.value);
  };

  const onClose = () => {
    setOpen(false);
    reset({});
  };

  const saveOnSubmit = () => {
    setIsLoading(true);

    callPost(`${apiList.vacation}/`, {
      id: data?.id ? data.id : null,
      employeeId: getValues('employeeId'),
      dayCode: 'ALL_VACATION',
      startDate: moment(getValues('toDate')[0]).format(
        dateFormats.WITHOUT_TIME
      ),
      endDate: moment(getValues('toDate')[1]).format(dateFormats.WITHOUT_TIME),
      startTime: getValues('startTime'),
      endTime: getValues('endTime'),
      typeCode: getValues('typeCode'),
    }).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title={`Амралт ${type}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Ажилтан'
        message={errors.employeeId?.message}
      >
        <Controller
          name='employeeId'
          control={control}
          defaultValue={watch('employeeId')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={getEmployeeOptions()}
                value={value}
                alert={errors.employeeId}
                hiddenClear
                onChange={(sel) => onChange(sel && sel.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Хамрах хугацаа'
        message={errors.toDate?.message}
      >
        <Controller
          name='toDate'
          control={control}
          defaultValue={watch('toDate')}
          render={({ field: { onChange, value } }) => {
            const getDates = (dates) =>
              dates?.length > 0 ? dates.map((date) => new Date(date)) : [];

            return (
              <DatePicker
                value={getDates(value)}
                alert={errors.toDate}
                onChange={(date) => onChange(getDates(date))}
                range
                shownCleaner
              />
            );
          }}
        />
      </FormElement>

      <FormElement
        label='Өдөр'
        message={errors.dayCode?.message}
      >
        <Controller
          name='dayCode'
          control={control}
          defaultValue={watch('dayCode')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={dayList}
                value={value}
                alert={errors.dayCode}
                hiddenClear
                onChange={(sel) => onChange(sel && sel.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Амралтын төрөл'
        message={errors.typeCode?.message}
      >
        <Controller
          name='typeCode'
          control={control}
          defaultValue={watch('typeCode')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={vacationTypes}
                value={value}
                alert={errors.typeCode}
                hiddenClear
                onChange={(sel) => typeOnChange(sel, onChange)}
              />
            </span>
          )}
        />
      </FormElement>

      {watch('typeCode') === 'VACATION_TYPE_HOUR' && (
        <>
          <FormElement
            label='Эхлэх цаг'
            message={errors.startTime?.message}
          >
            <Controller
              name='startTime'
              control={control}
              defaultValue={watch('startTime')}
              render={({ field: { onChange, value } }) => (
                <span className='w-full'>
                  <SelectTimes
                    value={value}
                    alert={errors.startTime}
                    hiddenClear
                    onChange={(sel) => onChange(sel && sel.value)}
                  />
                </span>
              )}
            />
          </FormElement>

          <FormElement
            label='Дуусах цаг'
            message={errors.endTime?.message}
          >
            <Controller
              name='endTime'
              control={control}
              defaultValue={watch('endTime')}
              render={({ field: { onChange, value } }) => (
                <span className='w-full'>
                  <SelectTimes
                    value={value}
                    alert={errors.endTime}
                    hiddenClear
                    onChange={(sel) => onChange(sel && sel.value)}
                  />
                </span>
              )}
            />
          </FormElement>
        </>
      )}
    </Modal>
  );
};

export default ActionEmpVacation;
