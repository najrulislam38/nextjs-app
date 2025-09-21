import Image from "next/image";

export default function Gallery() {
  return (
    <div>
      <h1 className="text-center text-4xl">Image Upload using img tag</h1>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/b/b6/Image_created_with_a_mobile_phone.png"
        alt="image"
        width={500}
        height={500}
        className="mx-auto"
      />
      <h1 className="text-center text-4xl">
        Image Upload using Nextjs Image component
      </h1>
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/b/b6/Image_created_with_a_mobile_phone.png"
        alt="image"
        width={700}
        height={700}
        className="mx-auto"
        unoptimized
      />
      <h1 className="text-center text-4xl">
        Image Upload from Local using Nextjs Image component
      </h1>
      <Image
        src="/Image_created_with_a_mobile_phone.png"
        alt="image"
        width={700}
        height={700}
        className="mx-auto"
      />
    </div>
  );
}
