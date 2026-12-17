import type { ReactNode } from "react";
import type { CalendarController } from "@fullcalendar/react";
import { EventCalendarNextIcon, EventCalendarPrevIcon } from "@/components/event-calendar-icons";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface EventCalendarToolbarProps {
  className?: string;
  filters?: ReactNode;
  action?: ReactNode;
  controller: CalendarController;
  availableViews: string[];
}

export function EventCalendarToolbar({
  className,
  filters,
  action,
  controller,
  availableViews,
}: EventCalendarToolbarProps) {
  const buttons = controller.getButtonState();

  return (
    <div
      className={cn(
        "grid grid-cols-[auto_auto] items-center justify-between gap-2 border-b",
        "max-[381px]:grid-cols-1 max-[381px]:justify-items-center md:grid-cols-[1fr_auto]",
        "xl:grid-cols-[auto_1fr_auto_auto] xl:gap-x-3",
        className,
      )}
    >
      <div className="flex items-center max-md:col-span-full max-md:w-full max-md:justify-center">
        <Button
          onClick={() => controller.prev()}
          disabled={buttons.prev.isDisabled}
          aria-label={buttons.prev.hint}
          variant="ghost"
          size="icon-sm"
        >
          <EventCalendarPrevIcon />
        </Button>
        <h2
          className="w-42 min-w-0 text-center text-base/4 font-semibold tracking-tight text-balance max-[360px]:text-sm/4 md:w-48 md:text-lg/4.5"
          aria-live="polite"
        >
          {controller.view?.title}
        </h2>
        <Button
          onClick={() => controller.next()}
          disabled={buttons.next.isDisabled}
          aria-label={buttons.next.hint}
          variant="ghost"
          size="icon-sm"
        >
          <EventCalendarNextIcon />
        </Button>
        <Button
          onClick={() => controller.today()}
          aria-label={buttons.today.hint}
          variant="outline"
          size="sm"
          className="ms-2 bg-card max-[360px]:ms-1 max-[360px]:px-1.5"
        >
          {buttons.today.text}
        </Button>
      </div>
      {filters}
      <Tabs
        className="md:justify-self-end"
        value={controller.view?.type ?? availableViews[0]}
        onValueChange={(view) => controller.changeView(view)}
      >
        <TabsList className="gap-0.5">
          {availableViews.map((availableView) => (
            <TabsTrigger
              key={availableView}
              value={availableView}
              className="px-2 text-[13px] data-[state=active]:bg-card max-[471px]:px-1.5 md:px-3"
              aria-label={buttons[availableView]?.hint}
            >
              {buttons[availableView]?.text}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {action}
    </div>
  );
}
