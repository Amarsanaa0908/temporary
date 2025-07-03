export const PLANBY_DEFAULT_SIZE = 4200;

export const USER_ROLES = {
  super: 'SUPER_ADMIN',
  organization: 'ORGANIZATION_ADMIN',
  company: 'COMPANY_ADMIN',
  branch: 'BRANCH_ADMIN',
  individual: 'INDIVIDUAL_ADMIN',
};

export const USER_STATUS = {
  register: 'STATUS_REGISTER',
  file: 'STATUS_FILE',
  fileCheck: 'STATUS_FILE_CHECK',
  orgConfirm: 'STATUS_ORG_CONFIRM',

  firstLogin: 'STATUS_FIRST_LOGIN',
  contract: 'STATUS_CONTRACT',
  inactive: 'STATUS_INACTIVE',
  pending: 'STATUS_PENDING',
  unpaid: 'STATUS_UNPAID',

  /* ==== SETTINGS(start) ======== */
  info: 'STATUS_INFO',
  career: 'STATUS_CAREER',
  service: 'STATUS_SERVICE',
  employee: 'STATUS_EMPLOYEE',
  timetable: 'STATUS_TIMETABLE',
  order: 'STATUS_ORDER',
  /* ==== SETTINGS(end) ========== */

  normal: 'STATUS_NORMAL',
};

export const dataType = {
  TEXT: 'text',
  NUMBER: 'number',
  DATE: 'date',
  DATETIME: 'datetime',
  AMOUNT: 'amount',
  PASSWORD: 'password',
  TEXTAREA: 'textarea',
  SELECT: 'select',
  CHECKBOX: 'checkbox',
  SET: 'set',
  BASE64: 'base64',
  SEPARATOR: 'separator',
};

export const dateFormats = {
  WITHOUT_TIME: 'YYYY-MM-DD',
  WITH_TIME: 'YYYY-MM-DD HH:mm:ss',
};

export const filterActions = {
  THAN_EQUAL: '<=>',
  EQUALS: '=',
  CONTAINS: 'like',
  IN_RANGE: 'between',
};
