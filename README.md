# Pageant Screen: guide

## File structure
    pageant-screen/
    ├── index.html     big screen (ito ang ifa-flash)
    ├── admin.html     live scorer at event settings
    ├── shared.js      sync at mga default
    ├── lux.js         background, diamond, crowns
    ├── extra.js       winners, awards, timer, sponsors, sound
    ├── extra-admin.js controls ng mga yon
    ├── api/state.js   password at database (para sa Vercel)
    └── README.md

## A. Subukan muna sa laptop (walang internet na kailangan)
1. I-right click ang zip, Extract All.
2. Buksan ang admin.html sa Chrome. Password: admin123
3. Click "Open big screen". I-drag ang window na yon sa projector (Windows key + P, piliin Extend).
4. I-double click ang big screen para mag full screen.
Sa mode na ito, iisang laptop at iisang browser lang. Hindi kasama ang mga na-upload dito kapag nag online ka.

## B. I-host sa Vercel (para puwedeng ibang device ang scorer)
1. Gumawa ng account sa github.com. New repository, piliin Private, Create.
2. Click "uploading an existing file". I-drag ang LAMAN ng pageant-screen folder (kasama ang api folder). Commit changes.
3. Sa vercel.com, Sign up gamit ang GitHub. Add New > Project > Import ang repository > Deploy.
4. Sa project, buksan ang Storage (o Marketplace), piliin Upstash for Redis, free plan, at i-Connect sa project.
5. Settings > Environment Variables. Add: Name = ADMIN_PASSWORD, Value = password na gusto mo.
6. Deployments > (...) sa pinakataas > Redeploy. Importante ito.
7. Big screen: https://PANGALAN.vercel.app
   Live scorer: https://PANGALAN.vercel.app/admin.html

## Sa event
- Segment > candidate > i-type ang scores > Show live score. Live ang bawat bago.
- Tapos na: Hide, then Next.
- Bawat segment may sariling scores. Ang Top 5 ay simple average ng kasalukuyang segment (walang weights). I-confirm sa tabulator.
- Isang live scorer lang nang sabay.
- Huwag i-share ang link: puwedeng basahin ng marunong ang scores kahit hindi pa naka-show.
- Video background: ilagay ang bg.mp4 sa tabi ng index.html (upload din sa GitHub), tapos i-type ang bg.mp4 sa settings.
- Mag rehearsal, at ihanda ang offline mode (A) bilang backup.
