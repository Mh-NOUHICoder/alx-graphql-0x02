import { useQuery, gql } from "@apollo/client";

const TEST_QUERY = gql`
  query {
    characters(page: 1) {
      results {
        id
        name
      }
    }
  }
`;

export default function TestComponent() {
  const { loading, error, data } = useQuery(TEST_QUERY);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.characters.results.map((char: any) => (
        <li key={char.id}>{char.name}</li>
      ))}
    </ul>
  );
}
