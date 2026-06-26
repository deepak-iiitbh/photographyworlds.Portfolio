import img_6829 from '../Manas & Shreya/IMG_6829.JPG.jpeg';
import img_6830 from '../Manas & Shreya/IMG_6830.JPG.jpeg';
import img_6831 from '../Manas & Shreya/IMG_6831.JPG.jpeg';
import img_6832 from '../Manas & Shreya/IMG_6832.JPG.jpeg';
import img_6833 from '../Manas & Shreya/IMG_6833.JPG.jpeg';
import img_6834 from '../Manas & Shreya/IMG_6834.JPG.jpeg';
import img_6835 from '../Manas & Shreya/IMG_6835.JPG.jpeg';
import img_6836 from '../Manas & Shreya/IMG_6836.JPG.jpeg';
import img_6837 from '../Manas & Shreya/IMG_6837.JPG.jpeg';
import img_6838 from '../Manas & Shreya/IMG_6838.JPG.jpeg';
import img_6839 from '../Manas & Shreya/IMG_6839.JPG.jpeg';

export default function TempView5() {
  const imgs = [
    { name: 'IMG_6829', src: img_6829 },
    { name: 'IMG_6830', src: img_6830 },
    { name: 'IMG_6831', src: img_6831 },
    { name: 'IMG_6832', src: img_6832 },
    { name: 'IMG_6833', src: img_6833 },
    { name: 'IMG_6834', src: img_6834 },
    { name: 'IMG_6835', src: img_6835 },
    { name: 'IMG_6836', src: img_6836 },
    { name: 'IMG_6837', src: img_6837 },
    { name: 'IMG_6838', src: img_6838 },
    { name: 'IMG_6839', src: img_6839 }
  ];

  return (
    <div className="p-8 pt-32 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Manas & Shreya Temp Image Viewer</h1>
      <div className="grid grid-cols-2 gap-8">
        {imgs.map((item) => (
          <div key={item.name} className="border p-4 rounded flex flex-col items-center">
            <h3 className="font-semibold mb-2">{item.name}</h3>
            <img src={item.src} alt={item.name} className="max-h-96 object-contain border" />
          </div>
        ))}
      </div>
    </div>
  );
}
