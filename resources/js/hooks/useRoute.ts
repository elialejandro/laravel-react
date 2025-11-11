import { usePage } from "@inertiajs/react"

type PageProps<TParams extends Record<string, unknown>, TQuery extends Record<string, unknown>> = {
  route: {
    params: TParams,
    query: TQuery
  }
}

function useRoute<
  TParams extends Record<string, unknown> = Record<string, unknown>,
  TQuery extends Record<string, unknown> = Record<string, unknown>
>() {
  const { props } = usePage<PageProps<TParams, TQuery>>();
  console.log(props);

  return {
    params: props.route.params,
    query: props.route.query,
  }
}

export { useRoute };

