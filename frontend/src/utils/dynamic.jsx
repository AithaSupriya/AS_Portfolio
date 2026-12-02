import { lazy, Suspense } from "react";

export default function dynamic(loader, { loading: Loading } = {}) {
  const Component = lazy(loader);
  return function LazyComponent(props) {
    return (
      <Suspense fallback={Loading ? <Loading /> : null}>
        <Component {...props} />
      </Suspense>
    );
  };
}
