import { redirect } from 'next/navigation';
import Banner from './(dashboard)/components/Banner';
import VideoIntro from './(dashboard)/components/VideoIntro';
import DuAn from './(dashboard)/components/DuAn';

export default function Home() {
  return (
    <>
      <Banner></Banner>
      <VideoIntro></VideoIntro>
      <DuAn></DuAn>
    </>
  );
}
