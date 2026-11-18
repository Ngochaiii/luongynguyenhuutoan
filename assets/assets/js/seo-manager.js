// seo-manager.js - DA VO HIEU HOA ngay 18/11/2026
//
// Ly do: script nay chay tren trinh duyet va lam 3 viec gay hai cho SEO:
//   1. Xoa toan bo <link rel="canonical"> trong HTML roi thay bang URL hien tai
//      -> pha huy cac canonical cheo tro ve trang chinh cua cac trang ban sao.
//   2. Xoa moi <meta name="robots"> va <meta name="googlebot">
//      -> go mat the noindex da dat cho cac trang mau / trang loi.
//   3. Bat removeTrailingSlash nen sinh canonical kieu "/vithuoc" (khong co dau /)
//      trong khi URL that la "/vithuoc/" -> canonical tro toi URL 404.
//
// Canonical va robots hien da duoc dat san, dung, ngay trong HTML tung trang,
// nen khong can script nao xu ly nua. File giu lai rong de khong 404.
