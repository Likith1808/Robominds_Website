import { Header, SiteHeaderSpacer } from "@/components/ui/navbar";
import { useState } from "react";

export default function Navbar() {
  const [announcementVisible, setAnnouncementVisible] = useState(true);

  return (
    <>
      <Header onAnnouncementVisibilityChange={setAnnouncementVisible} />
      <SiteHeaderSpacer announcementVisible={announcementVisible} />
    </>
  );
}
