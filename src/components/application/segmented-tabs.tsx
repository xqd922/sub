'use client'

import { Tabs } from '@cloudflare/kumo/components/tabs'
import type { TabsItem, TabsProps } from '@cloudflare/kumo/components/tabs'
import { cx } from '@/utils/cx'

type SegmentedTabsProps = Omit<TabsProps, 'variant'>

const ITEM_MOTION_CLASS =
  'transition-[color,transform] duration-200 ease-out active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100'

const INDICATOR_MOTION_CLASS =
  'duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0'

export function SegmentedTabs({ tabs, indicatorClassName, ...props }: SegmentedTabsProps) {
  const animatedTabs: TabsItem[] | undefined = tabs?.map((tab) => ({
    ...tab,
    className: cx(ITEM_MOTION_CLASS, tab.className),
  }))

  return (
    <Tabs
      {...props}
      tabs={animatedTabs}
      variant="segmented"
      indicatorClassName={cx(INDICATOR_MOTION_CLASS, indicatorClassName)}
    />
  )
}
