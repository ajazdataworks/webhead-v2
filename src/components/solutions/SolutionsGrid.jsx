import SolutionCard from "./SolutionCard";
import solutionsData from "./solutionsData";

const SolutionsGrid = () => {
  return (
    <section
      className="
        mt-16
        grid
        grid-cols-1
        gap-8
        sm:grid-cols-2
        xl:grid-cols-3
      "
    >
      {solutionsData.map((solution) => (
        <SolutionCard
          key={solution.id}
          solution={solution}
        />
      ))}
    </section>
  );
};

export default SolutionsGrid;