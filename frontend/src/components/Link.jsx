import { Link as RouterLink } from "react-router-dom";

export default function Link({ href, prefetch, ...props }) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return <RouterLink to={href} {...props} />;
  }
  return <a href={href} {...props} />;
}
