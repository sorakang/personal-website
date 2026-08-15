export default async function getPosts() {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL);
    if (!response.ok) {
      throw new Error(`Posts request failed with status ${response.status}`);
    }

    return await response.json();
  } catch (e) {
    console.error(e);
    return [];
  }
}
