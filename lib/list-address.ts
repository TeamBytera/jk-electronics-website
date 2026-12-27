"use client"

import { useSyncExternalStore } from 'react'

const PATH = '/products'
const KEY = 'jk-list:/products'
const subscribe = () => () => undefined

/** Keeps the category, search, price options and page now in the product list's address, for the way back from a product. Per browser tab. */
export function rememberProductList() {
  // Ignores a call that arrives when the address has already moved on.
  if (window.location.pathname.replace(/\/$/, '') !== PATH) return
  try {
    sessionStorage.setItem(KEY, window.location.search)
  } catch {
    // storage blocked: Back opens the list from the start
  }
}

function listAddress(): string {
  try {
    return PATH + (sessionStorage.getItem(KEY) ?? '')
  } catch {
    return PATH
  }
}

/** Address of the product list as it was last seen in this tab. */
export function useProductListAddress(): string {
  return useSyncExternalStore(subscribe, listAddress, () => PATH)
}
