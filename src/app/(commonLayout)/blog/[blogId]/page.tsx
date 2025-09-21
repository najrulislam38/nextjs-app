export default async function BlogDetails({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  console.log(await params);
  return (
    <div>
      <h1>This is BlogDetails Component</h1>
    </div>
  );
}
