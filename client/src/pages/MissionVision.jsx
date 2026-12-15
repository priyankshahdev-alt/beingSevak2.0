import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { usePageData } from '../content/ContentProvider';
import { MISSION_VISION_DEFAULTS } from '../content/pageDefaults';

const MissionVision = () => {
  const data = {
    ...MISSION_VISION_DEFAULTS,
    ...(usePageData('mission-vision') || {}),
  };

  return (
    <>
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        :root{--navy:#03163E;--mid:#315371;--cyan:#00A2D9;--cyan-light:#33bce8;--green:#2eb85c;--white:#ffffff;--light:#f4f7fb;--text:#333;--text-mid:#4a5568;--gold:#D4AF37}
        body{font-family:'Figtree', 'Open Sans',sans-serif;color:var(--text);background:#f3f3f3}
        .hero-banner{position:relative;height:420px;background:linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)),url('https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246229/Beingsevak/images/opt/hero1.webp') center/cover no-repeat;display:flex;align-items:center;justify-content:center;text-align:center;color:white}
        .hero-content h1{font-family:'Montserrat',sans-serif;font-size:58px;font-weight:900;margin-bottom:15px;text-transform:uppercase}
        .breadcrumb{font-size:18px;font-weight:600}
        .breadcrumb span{color:var(--cyan)}
        .mv-section{padding:80px 20px;background:#f3f3f3}
        .mv-container{max-width:1300px;margin:auto;display:flex;justify-content:center;align-items:flex-start;gap:40px;flex-wrap:wrap}
        .mv-card{width:360px;background:#fff;padding:18px;box-shadow:0 3px 10px rgba(0,0,0,0.12);transition:0.3s;border-radius:6px}
        .mv-card:hover{transform:translateY(-5px)}
        .mv-card img{width:100%;height:auto;display:block;border-radius:4px}
        .mv-card h2{font-family:'Montserrat',sans-serif;font-size:36px;color:#1653a2;margin:22px 0 18px;text-align:center;font-weight:800}
        .mv-card p{font-size:17px;line-height:2;text-align: left;color:#444}
        .values-box{width:280px;padding-top:90px}
        .values-box h2{color:#1653a2;font-size:42px;font-family:'Montserrat',sans-serif;font-weight:800;margin-bottom:40px}
        .value-item{display:flex;align-items:center;gap:18px;margin-bottom:28px;font-size:20px;font-weight:500;color:#333}
        .value-item i{color:#1653a2;font-size:28px;width:35px}
        @media(max-width:1100px){.mv-container{flex-direction:column;align-items:center}.values-box{padding-top:10px;width:360px}.values-box h2{text-align:center}}
        @media(max-width:768px){.hero-banner{height:320px}.hero-content h1{font-size:34px}.mv-card{width:100%;max-width:360px}.values-box{width:100%;max-width:360px}}
      `}</style>

      <section
        className="hero-banner"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('${data.banner.image}')`,
        }}
      >
        <div className="hero-content">
          <h1>{data.banner.title}</h1>
          <div className="breadcrumb">
            Home <span>»</span> {data.banner.breadcrumb}
          </div>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-container">
          <div className="mv-card">
            <img src={data.mission.image} alt={data.mission.title} />
            <h2>{data.mission.title}</h2>
            <p>{data.mission.text}</p>
          </div>
          <div className="values-box">
            <h2>{data.values.title}</h2>
            {data.values.items.map((value, index) => (
              <div className="value-item" key={`${value.label}-${index}`}>
                <i className={`fas ${value.icon}`}></i>
                <span>{value.label}</span>
              </div>
            ))}
          </div>
          <div className="mv-card">
            <img src={data.vision.image} alt={data.vision.title} />
            <h2>{data.vision.title}</h2>
            <p>{data.vision.text}</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default MissionVision;
