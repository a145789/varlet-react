import { describe, expect, it } from 'vite-plus/test'
import { arEG, enUS, faIR, jaJP, zhCN, zhHK, zhTW } from './index'
import type { VarletLocale } from './index'

const LOCALES: ReadonlyArray<readonly [string, VarletLocale]> = [
  ['zh-CN', zhCN],
  ['en-US', enUS],
  ['zh-TW', zhTW],
  ['zh-HK', zhHK],
  ['ja-JP', jaJP],
  ['ar-EG', arEG],
  ['fa-IR', faIR],
]

describe('locales', () => {
  it('exports all 7 locale packs with matching lang tags and required dictionaries', () => {
    expect(LOCALES).toHaveLength(7)

    for (const [expectedLang, locale] of LOCALES) {
      expect(locale.lang).toBe(expectedLang)
      expect(locale.dialogTitle).toBeTruthy()
      expect(locale.dialogConfirmButtonText).toBeTruthy()
      expect(locale.dialogCancelButtonText).toBeTruthy()
      expect(locale.actionSheetTitle).toBeTruthy()
      expect(locale.selectEmptyText).toBeTruthy()
      expect(Object.keys(locale.datePickerMonthDict)).toHaveLength(12)
      expect(Object.keys(locale.datePickerWeekDict)).toHaveLength(7)
    }
  })

  it('formats Arabic date picker titles properly', () => {
    expect(
      arEG.datePickerFormatTitle?.({
        year: '2026',
        month: '01',
        day: '05',
        week: '1',
        monthName: 'يناير',
        weekName: 'الاثنين',
      }),
    ).toBe('الاثنين, يناير 5')
  })
})
