import { describe, expect, it } from 'vitest'
import { signalStatusInfo, validateSignalPrices } from './signals'

describe('signal pricing validation', () => {
  it('accepts a valid buy signal', () => expect(validateSignalPrices({ direction: 'buy', stop_loss: 90, entry_price: 100, take_profit: 110 })).toEqual({}))
  it('accepts a valid sell signal', () => expect(validateSignalPrices({ direction: 'sell', take_profit: 90, entry_price: 100, stop_loss: 110 })).toEqual({}))
  it('rejects invalid price ordering and exposes all status labels', () => {
    expect(validateSignalPrices({ direction: 'buy', stop_loss: 101, entry_price: 100, take_profit: 110 })._form).toBeTruthy()
    expect(signalStatusInfo('rejected').label).toBe('ردشده')
  })
})
