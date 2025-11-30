import classNames from "classnames";
import { StarIcon } from "./StarIcon";
import { EarthIcon } from "./EarthIcon";
import styles from "./CustomTable.module.css";

export type CellVariant = "star" | "text" | "earth";

interface StarCellProps {
  variant: "star";
  count?: number;
}

interface EarthCellProps {
  variant: "earth";
  count?: number;
}

interface TextCellProps {
  variant: "text";
  text?: string;
  className?: string;
}

type CellProps = StarCellProps | EarthCellProps | TextCellProps;

export const Cell = (props: CellProps) => {
  const { variant } = props;

  const renderIcons = (
    IconComponent: React.ComponentType<{ className?: string }>,
    filledCount: number,
    filledClass: string
  ) => {
    return Array.from({ length: 5 }, (_, index) => (
      <IconComponent
        key={index}
        className={classNames(
          styles.cellIcon,
          index < filledCount
            ? classNames(styles.cellIconFilled, filledClass)
            : styles.cellIconEmpty
        )}
      />
    ));
  };

  if (variant === "star") {
    const { count = 0 } = props as StarCellProps;
    return (
      <div className={styles.cellIconContainer} data-testid="star-cell">
        {renderIcons(StarIcon, count, styles.cellStarFilled)}
      </div>
    );
  }

  if (variant === "earth") {
    const { count = 0 } = props as EarthCellProps;
    return (
      <div className={styles.cellIconContainer} data-testid="earth-cell">
        {renderIcons(EarthIcon, count, styles.cellEarthFilled)}
      </div>
    );
  }

  // variant === "text"
  const { text, className } = props as TextCellProps;
  return <span className={classNames(styles.cellText, className)}>{text}</span>;
};
