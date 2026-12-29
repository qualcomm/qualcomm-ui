// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {useCallback, useEffect, useState} from "react"

import {useCopyToClipboardContext} from "./copy-to-clipboard-context.js"

export interface UseCopyToClipboardProps {
  valueOrFn: (() => Promise<string>) | (() => string) | string
}

export interface UseCopyToClipboard {
  copyToClipboard: () => void
  isCopied: boolean
}

export function useCopyToClipboard(
  props: UseCopyToClipboardProps,
): UseCopyToClipboard {
  const context = useCopyToClipboardContext(false)
  const {valueOrFn} = props
  const [isCopied, setCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) {
      return () => {}
    }
    const timerId = setTimeout(() => {
      setCopied(false)
    }, 2000)

    return () => {
      clearTimeout(timerId)
    }
  }, [isCopied])

  const copyToClipboard = useCallback(async () => {
    const value =
      typeof valueOrFn === "function" ? await (valueOrFn() as any) : valueOrFn
    if (!value) {
      console.error("No value to copy!")
      return
    }

    try {
      await writeToClipboard(value)
      setCopied(true)
    } catch {
      console.error("Failed to copy!")
    }
  }, [valueOrFn])

  return {
    copyToClipboard: context?.copyToClipboard || copyToClipboard,
    isCopied: context?.isCopied ?? isCopied,
  }
}

async function writeToClipboard(value: string): Promise<void> {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(value)
      return
    } catch {}
  }
  copyWithExecCommand(value)
}

/** Fallback for insecure connections, where `navigator.clipboard` is unavailable. */
function copyWithExecCommand(value: string): void {
  const previousFocus = document.activeElement
  const textarea = document.createElement("textarea")
  textarea.value = value
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  try {
    if (!document.execCommand("copy")) {
      throw new Error("execCommand copy failed")
    }
  } finally {
    textarea.remove()
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus({preventScroll: true})
    }
  }
}
