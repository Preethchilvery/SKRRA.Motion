import React from 'react';
import { Star } from 'lucide-react';

const users = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCbhaIxqk4hlfiu_-VPSllK8FrYovq0895eHs3IZFQjiqeaCe6qkg7D73GbNeAe1fupy1JnbMWAVGn-FfT8zbBm_19p1kZoP6ZUvsV6uHhdzkTnFqYLIapRZQPSTCgOTucGzcvWcvT1b1icJvCT9rlKNKHFbZrUXfQo5PEzzr5ZDCEzJUAdV22ls-u3-S09m8s7LQfkpPwwahPaht6vDUcYgwW53UgMG7gbdZLqrUjLAgQ9PgtythUPLozHN06Npbs7JmkzpYQED_0",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCg2Do8bV2EH4La5H-5E2TcenCXJ1GNL49Wc1zMNEB0JF28fFsksUECLRsvxBkobvfIeRUbov0jUxGPToszbmlKcxAxWoTsmcsDha37aCxEmigd8jWlVzXhg4dfMZ9mWDUVIhDRJhDNlBMJ8bGYuK5QtTF3pSvJ1Lcvl557UtaoM_U02hxyi1D8-mum_0ls8ICWuQo_QBT4Dn-qXJZt_aLULf5nYY9RGeg6Fm53u2kCm9oTFOkR4aTBNo6VgcyRInJNOVAmOwiBroE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD5L-cHRW1D0kGD233-hTXq-IAmi_ovtTdpYg-HT71Yfb3rzU7m7VP81PK9uHRfoX_Jlg-S_3avrspWLfmyKvgWDJQ-XG6qOcn7fQh_xBg4KlsmiZvLUVJ91hUUeZTvDzLVlOmO1S6oblI65VKeMU42g_dp-l141JH4_EmOyRaiC5w7fbkHdMZlwodtYltdKHWsTpC1dpgsmerZtbLz8cbYemSpdv1FXSfpXD65WJ43G-WWVedaJzTQcgYtGy4XAVMYtnYO1gn0DYk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBPyZ-vcrUNvo0jd1opl1Iw0lsAq-JdsP6x1CXaat1kwVBKASGJA1VlBvkt5CxAjA6nkOIy1LhSNvLbMvCgr2UwNo24Mgq-POAhq9FMia1xuvDjmzYZTHYM4Rh2d8DkLdg7VZP91dfY3S531m0tiDWflhNmuKpfvUJoC3Emq0MZA4CNx_Riy397EfMRx4OMILrcsWJKh57l0lv5sbgmqahXd6OJuJiE1ac0YpnrKyqbeJGNKTrU2mrAhlyxitgyR8qVYz5jMPaxfdE"
];

const AvatarStack: React.FC = () => {
  return (
    <div className="flex items-center gap-3 mb-1">
      <div className="flex pl-2">
        {users.map((src, index) => (
          <img 
            key={index}
            alt={`User ${index + 1}`} 
            src={src} 
            className="w-10 h-10 rounded-full object-cover shadow-sm border-2 border-white transition-transform hover:-translate-y-1 hover:z-20 relative"
            style={{ marginLeft: index === 0 ? 0 : '-12px', zIndex: 10 - index }}
          />
        ))}
      </div>
      <div className="flex gap-0.5 text-orange-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="w-4 h-4 fill-current text-orange-400" />
        ))}
      </div>
    </div>
  );
};

export default AvatarStack;