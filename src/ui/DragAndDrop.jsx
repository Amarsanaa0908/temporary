'use client';

import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove } from '@dnd-kit/sortable';
import {
  restrictToFirstScrollableAncestor,
  restrictToVerticalAxis,
} from '@dnd-kit/modifiers';
import { CSS } from '@dnd-kit/utilities';
import { LuArrowUpDown, LuIterationCw } from 'react-icons/lu';

const DragAndDrop = ({
  items,
  spaceBetween = 8,
  backgroundColor = '',
  rounded = 6,
  paddingX = 8,
  paddingY = 4,
  hideReset = false,
  onChange,
}) => {
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);

    const newItems = arrayMove(items, oldIndex, newIndex).map(
      (item, index) => ({
        ...item,
        number: index + 1,
      })
    );

    onChange(newItems);
  };

  const resetOrder = () => {
    const reseting = items.map((item) => ({
      ...item,
      number: item.id,
    }));

    const fixing = reseting.sort((a, b) => a.number - b.number);

    onChange(fixing);
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis, restrictToFirstScrollableAncestor]}
    >
      {hideReset || (
        <button
          className='h-auto p-1'
          type='button'
          onClick={resetOrder}
        >
          <LuIterationCw />
        </button>
      )}

      <div className='h-fit overflow-y-auto'>
        <SortableContext items={items.map((item) => item.id)}>
          <div
            className='flex flex-col'
            style={{ gap: spaceBetween }}
          >
            {items.map((item) => (
              <SortableItem
                key={item.id}
                item={item}
                backgroundColor={backgroundColor}
                rounded={rounded}
                paddingX={paddingX}
                paddingY={paddingY}
              />
            ))}
          </div>
        </SortableContext>
      </div>
    </DndContext>
  );
};

function SortableItem({ item, backgroundColor, rounded, paddingX, paddingY }) {
  const { setNodeRef, attributes, listeners, transform, transition } =
    useSortable({ id: item.id });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        backgroundColor: backgroundColor,
        borderRadius: rounded,
        paddingInline: paddingX,
        paddingBlock: paddingY,
      }}
      className='!cursor-row-resize flex justify-between items-center gap-2 hover:bg-gray-100/80'
    >
      <LuArrowUpDown size={14} />

      <span className='flex-1 flex gap-1'>
        <p>{item.number}.</p>

        <span className='w-full flex justify-between items-center'>
          {item.label}

          <p
            className={['text-sm', item.prefixBold ? 'font-semibold' : ''].join(
              ' '
            )}
          >
            {item.prefix}
          </p>
        </span>
      </span>
    </div>
  );
}

export default DragAndDrop;
