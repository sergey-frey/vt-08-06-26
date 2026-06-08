import { ALL_FILTER } from "../shared/constants";
import { getFilterCount } from "./get-filter-count";

export const MOCK_COURSES = [
  {
    badge: {
      label: "Marketing",
      color: "success",
    },
    title: "The Ultimate Google Ads Training Course",
    price: 100,
    author: "Jerome Bell",
  },
  {
    badge: {
      label: "Management",
      color: "info",
    },
    title: "Prduct Management Fundamentals",
    price: 480,
    author: "Marvin McKinney",
  },
  {
    badge: {
      label: "HR & Recruting",
      color: "warning",
    },
    title: "HR  Management and Analytics",
    price: 200,
    author: "Leslie Alexander Li",
  },
  {
    badge: {
      label: "Marketing",
      color: "success",
    },
    title: "Brand Management & PR Communications",
    price: 530,
    author: "Kristin Watson",
  },
  {
    badge: {
      label: "Design",
      color: "danger",
    },
    title: "Graphic Design Basic",
    price: 500,
    author: "Guy Hawkins",
  },
  {
    badge: {
      label: "Management",
      color: "info",
    },
    title: "Business Development Management",
    price: 400,
    author: "Dianne Russell",
  },
  {
    badge: {
      label: "Development",
      color: "info2",
    },
    title: "Highload Software Architecture",
    price: 600,
    author: "Brooklyn Simmons",
  },
  {
    badge: {
      label: "HR & Recruting",
      color: "warning",
    },
    title: "Human Resources – Selection and Recruitment",
    price: 150,
    author: "Kathryn Murphy",
  },
  {
    badge: {
      label: "Design",
      color: "danger",
    },
    title: "User Experience. Human-centered Design",
    price: 240,
    author: "Cody Fisher",
  },
].map((item, i) => ({
  ...item,
  image: `/img/image-${i + 1}.png`,
}));

export const MOCK_FILTERS = [
  {
    children: "All",
  },
  {
    children: "Marketing",
  },
  {
    children: "Management",
  },
  {
    children: "HR & Recruting",
  },
  {
    children: "Design",
  },
  {
    children: "Development",
  },
].map((item) => {
  const isAll = item.children === ALL_FILTER;
  const count = isAll
    ? MOCK_COURSES.length
    : getFilterCount(item.children, MOCK_COURSES);

  return {
    ...item,
    isActive: isAll,
    count,
  };
});
