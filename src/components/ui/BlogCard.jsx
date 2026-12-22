import { Link } from "react-router-dom";


function BlogCard(props) {
 const formattedDate = new Date(props.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

 
  return (
    <div className="h-full flex flex-col gap-4 bg-[#21151B]/90 border border-[#58303D] rounded-xl p-4 shadow-lg hover:bg-[#2B1A22]/95 transition-colors">

      {/* Image */}
      <Link to={`/post/view/${props.id}`}  className="block h-[212px] sm:h-[360px] shrink-0">
        <img
          className="w-full h-full object-cover rounded-lg"
          src={props.image}
          alt={props.title}
        />
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1">

        {/* Category */}
        <div className="flex">
          <span className="bg-[#58303D] rounded-full px-3 py-1 text-sm font-semibold text-[#EFA3A3] mb-2">
            {props.category}
          </span>
        </div>

        {/* Title */}
        <Link to={`/post/view/${props.id}`} >
          <h2 className="min-h-[3.5rem] text-start font-bold text-xl mb-2 text-[#EDEBE8] line-clamp-2 hover:underline">
            {props.title}
          </h2>
        </Link>

        {/* Description */}
        <p className="min-h-[3.75rem] text-[#C9B8BE] text-sm mb-4 line-clamp-3">
          {props.description}
        </p>

        {/* Author & Date */}
        <div className="flex items-center text-sm text-[#FFCC99] mt-auto pt-2">
          <span>{props.author}</span>
          <span className="mx-2 text-gray-400">|</span>
          <span>{formattedDate}</span>
        </div>

      </div>
    </div>
  );
}

export default BlogCard;
