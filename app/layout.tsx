import type { Metadata } from 'next';
import { Mukta } from 'next/font/google';
import "./globals.css";
import AnnouncementBar from '@/src/components/AnnouncementBar';
import Navbar from '@/src/components/Navbar';

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["200", "300","400","500","600","700","800"]
})

export const metadata: Metadata ={
  title :"Nest Nepal | Google Workspace Partner",
  description:"Get Google Workspace for your business in Nepal.",

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AnnouncementBar/>
        <Navbar/>
        <main>{children} </main>
      </body>
    </html>
  );
}