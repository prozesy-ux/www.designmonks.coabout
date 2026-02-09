export type StatCardProps = {
  title: string;
  titleIsBold?: boolean;
  statValue: string;
  description: string;
  variant: string;
  innerVariant: string;
};

export const StatCard = (props: StatCardProps) => {
  return (
    <div
      className={`items-stretch box-border caret-transparent flex justify-start rounded-2xl ${props.variant}`}
    >
      <div
        className={`bg-zinc-50 box-border caret-transparent w-full mx-px px-5 py-7 rounded-2xl md:px-[30px] md:py-8 ${props.innerVariant}`}
      >
        <h3 className="text-neutral-950 text-2xl font-bold box-border caret-transparent leading-[28.8px] font-redhatdisplay_variablefont_wght">
          {props.titleIsBold ? (
            <strong className="box-border caret-transparent">
              {props.title}
            </strong>
          ) : (
            props.title
          )}
        </h3>
        <div className="text-neutral-950 text-[32px] font-bold box-border caret-transparent leading-[38.4px] my-2 font-redhatdisplay_variablefont_wght md:text-[56px] md:leading-[67.2px] md:mt-12 md:mb-6">
          {props.statValue}
        </div>
        <p className="text-base box-border caret-transparent tracking-[0.36px] leading-6">
          {props.description}
        </p>
      </div>
    </div>
  );
};
