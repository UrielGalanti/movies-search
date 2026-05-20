import CardPeli from "../CardPeli";
import "./MovieList.css";

export default function MovieList({ items, onItemSelect }) {
  return (
    <div className="movie-list">
      {items.map((item) => (
        <CardPeli
          key={item.imdbID}
          item={item}
          onSelect={() => onItemSelect(item.imdbID)}
        />
      ))}
    </div>
  );
}