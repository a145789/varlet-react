export type MonthKey =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12'

export type WeekKey = '0' | '1' | '2' | '3' | '4' | '5' | '6'

export interface LocaleDictEntry {
  name: string
  abbr: string
}

export interface VarletLocale {
  /** Locale tag (e.g. `'zh-CN'`, `'en-US'`). */
  lang: string
  // Dialog
  dialogTitle: string
  dialogConfirmButtonText: string
  dialogCancelButtonText: string
  // ActionSheet
  actionSheetTitle: string
  // List
  listLoadingText: string
  listFinishedText: string
  listErrorText: string
  // Picker
  pickerTitle: string
  pickerConfirmButtonText: string
  pickerCancelButtonText: string
  // DatePicker
  datePickerMonthDict: Record<MonthKey, LocaleDictEntry>
  datePickerWeekDict: Record<WeekKey, LocaleDictEntry>
  datePickerSelected: string
  datePickerHint: string
  datePickerYearHint: string
  datePickerMonthHint: string
  datePickerFormatTitle?: (date: {
    year: string
    month: MonthKey
    day: string
    week: WeekKey
    monthName: string
    weekName: string
  }) => string
  // Pagination
  paginationItem: string
  paginationPage: string
  paginationJump: string
  // TimePicker
  timePickerHint: string
  // Select
  selectEmptyText: string
  // DataTable
  dataTableEmptyText: string
}
