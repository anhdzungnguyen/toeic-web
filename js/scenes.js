/* Hình minh họa đơn giản cho Part 1 (vẽ bằng SVG). Thêm cảnh mới: TOEIC.scenes.ten_canh = svg(`...`) */
window.TOEIC.scenes = (function () {
  const svg = b => '<svg viewBox="0 0 240 150" class="scene-svg" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + b + '</svg>';
  const head = (x, y) => `<circle cx="${x}" cy="${y}" r="11"/>`;
  // Trợ giúp vẽ: đường, người đứng, mũ bảo hộ, tóc dài, xe đạp, chậu cây, bàn ngoài trời có ghế úp ngược (ô mở/gập)
  const P = d => `<path d="${d}"/>`;
  const stand = (x, y = 40) => head(x, y) + P(`M${x} ${y + 11}v46l-12 45m12-45l12 45`);
  const hard = (x, y) => head(x, y) + `<path d="M${x - 12} ${y - 2}a12 12 0 0 1 24 0z" fill="currentColor"/>`;
  const hair = (x, y) => P(`M${x - 11} ${y}v14M${x + 11} ${y}v14`);
  const bike = (x, y) => `<circle cx="${x}" cy="${y}" r="12"/><circle cx="${x + 40}" cy="${y}" r="12"/>` + P(`M${x} ${y}l14-22h18l8 22M${x} ${y}h20l-6-22M${x + 20} ${y}l12-22l-2-7h6M${x + 10} ${y - 24}h8`);
  const pot = (x, y) => P(`M${x - 7} ${y}h14l-3 12h-8zM${x} ${y}v-8m0 3l-5-5m5 3l5-5`);
  const patio = (x, open) => P(`M${x - 25} 110h50M${x} 110v32M${x - 12} 142h24M${x - 30} 107h18v-16M${x - 30} 107v-16M${x - 30} 107v24M${x + 12} 107h18v-16M${x + 30} 107v24M${x + 12} 107v-16M${x} 110V` + (open ? `26M${x - 34} 40Q${x} 12 ${x + 34} 40z` : `14l-5 8 5 34 5-34z`));
  const tiny = x => `<circle cx="${x}" cy="50" r="7"/>` + P(`M${x} 57v20l-6 17M${x} 77l6 17M${x} 62l-6 12M${x} 62l6 12`);
  const waves = y => P(`M0 ${y}q10-4 20 0` + 't20 0'.repeat(11));
  return {
    woman_desk: svg(`<path d="M20 102h200M38 102v40M202 102v40"/><rect x="122" y="48" width="64" height="42" rx="4"/><path d="M154 90v12"/><rect x="96" y="96" width="44" height="5" fill="currentColor"/>${head(66, 46)}<path d="M66 57v40M66 70l32 26M66 97h-8v45M58 97l-14 45"/><path d="M188 98h26M188 92h26M190 86h22"/>`),
    man_cup: svg(`${head(90, 36)}<path d="M90 47v50M90 97l-14 45M90 97l14 45M90 62l-18 26M90 62l24 12"/><rect x="112" y="66" width="12" height="16" rx="2"/><path d="M124 70h4v8h-4"/><rect x="160" y="22" width="60" height="70" rx="2"/><path d="M190 22v70M160 57h60M10 142h220"/>`),
    boxes: svg(`<path d="M10 142h220"/><rect x="30" y="102" width="50" height="40"/><rect x="30" y="62" width="50" height="40"/><rect x="38" y="22" width="40" height="40"/><rect x="100" y="112" width="40" height="30"/><rect x="100" y="82" width="40" height="30"/><rect x="160" y="102" width="56" height="40"/><path d="M55 102v40M55 62v40M120 112v30M188 102v40"/>`),
    handshake: svg(`<rect x="95" y="8" width="50" height="40" rx="2"/><path d="M120 8v40"/>${head(70, 40)}${head(170, 40)}<path d="M70 51v48M70 99l-12 43M70 99l12 43M170 51v48M170 99l-12 43M170 99l12 43M70 64l30 16h40l30-16"/>`),
    ladder: svg(`<path d="M10 142h220M30 10v132"/><rect x="60" y="30" width="50" height="50" rx="2"/><path d="M85 30v50M60 55h50"/><path d="M150 142l34-128M174 142l34-128"/><path d="M155 124h24M160 104h24M165 84h24M170 64h24M175 44h24"/>`),
    presenter: svg(`<rect x="130" y="14" width="96" height="70" rx="3"/><path d="M144 72v-14M162 72v-26M180 72v-20M198 72v-38M214 72v-46"/>${head(98, 40)}<path d="M98 51v46M98 97l-12 45M98 97l12 45M98 64l32-14M98 64l-18 26"/><path d="M14 142a14 14 0 0 1 28 0M46 142a14 14 0 0 1 28 0M28 112a8 8 0 1 0 0.1 0M60 112a8 8 0 1 0 0.1 0"/>`),
    table_chairs: svg(`<path d="M10 142h220"/><ellipse cx="120" cy="88" rx="62" ry="12"/><path d="M120 100v42M100 142h40"/><path d="M114 76h12l-2-14h-8z"/><path d="M116 62l-6-16M120 62v-20M124 62l6-16"/><circle cx="110" cy="44" r="4"/><circle cx="120" cy="40" r="4"/><circle cx="130" cy="44" r="4"/><path d="M36 60v82M36 104h26v38M62 104v-6"/><path d="M204 60v82M204 104h-26v38M178 104v-6"/>`),
    // Xe đạp dựng hàng dọc lan can bờ sông, không người
    bikes_railing: svg(waves(30) + waves(48) + P('M10 72h220M10 88h220M20 72v70M80 72v70M140 72v70M200 72v70M10 142h220') + bike(24, 130) + bike(88, 130) + bike(152, 130)),
    // Phụ nữ cầm bình tưới cây trên bậu cửa sổ (cửa sổ đóng)
    woman_watering_plants: svg(`<rect x="130" y="14" width="84" height="66"/>` + P('M172 14v66M130 47h84M124 80h96M10 142h220') + pot(148, 68) + pot(172, 68) + pot(196, 68) + head(70, 40) + hair(70, 40) + P('M70 51v21M70 72l-14 34h28zM64 106v36M76 106v36M70 62l24 10M70 62l-14 22M114 80l16-14M96 68q8-10 16 0M134 66l4 7M138 62l6 6') + `<rect x="94" y="68" width="20" height="16" rx="2"/>`),
    // Phục vụ đeo tạp dề rót nước vào ly cho khách ngồi
    waiter_pouring: svg(P('M118 100h104M130 100v42M210 100v42M150 84l2 16h10l2-16M152 92h10M222 60v82M196 63v37M196 74l-14 22M84 64h38M84 64l-14 24M76 70h16v34h-16zM122 58h16l2 18h-18zM122 62h-4v10h4M138 58l6-4M144 56q8 12 12 28M10 142h220') + head(196, 52) + stand(84)),
    // Người chạy bộ trên lối đi công viên, có cây và ghế trống
    jogger_path: svg(P('M60 142l50-90M180 142l-50-90M30 90v52M200 74v26M184 118h40M188 118v24M220 118v24M184 104h40M184 104v14M120 51l-4 38l14 22l-4 20M116 89l-12 20l-14 4M119 62l12 10l8-10M119 62l-14 8l-4 12') + `<circle cx="30" cy="70" r="20"/><circle cx="200" cy="60" r="14"/>` + head(122, 40)),
    // Phụ nữ cầm ô gập đứng ở trạm xe buýt, xe buýt ở xa
    bus_stop_woman: svg(P('M10 142h220M36 142V36M28 22h16v8h-16zM78 51v24M78 75l-12 30h24zM72 105v37M84 105v37M78 62l14 24M78 62l-12 22M92 86l6 52M93 98l-3 26 8 10 2-34zM166 104h54v10h-54zM184 104v10M202 104v10') + `<rect x="22" y="14" width="28" height="22" rx="3"/>` + head(78, 40) + hair(78, 40) + `<rect x="160" y="96" width="66" height="34" rx="4"/><circle cx="176" cy="132" r="6"/><circle cx="210" cy="132" r="6"/>`),
    // Người đàn ông kéo vali bánh xe qua sảnh, bảng giờ bay phía trên
    airport_suitcase: svg(`<rect x="130" y="8" width="96" height="40" rx="2"/><rect x="104" y="106" width="30" height="30" rx="3"/><circle cx="110" cy="139" r="2"/><circle cx="128" cy="139" r="2"/>` + P('M138 18h28M174 18h20M202 18h16M138 28h28M174 28h20M202 28h16M138 38h28M174 38h20M202 38h16M10 142h220M70 51v46l-16 45M70 97l14 45M70 64l26 22l12 20M70 64l-14 22') + head(70, 40)),
    // Hai công nhân đội mũ bảo hộ khiêng ván, giàn giáo phía sau
    workers_plank_scaffold: svg(hard(46, 40) + hard(128, 40) + `<rect x="22" y="52" width="130" height="6"/>` + P('M46 51v46l-12 45m12-45l12 45M128 51v46l-12 45m12-45l12 45M46 66l-8-8M46 66l8-8M128 66l-8-8M128 66l8-8M10 142h220M180 142V14M230 142V14M180 50h50M180 96h50M180 142l50-46M180 96l50-46M180 50l50-36')),
    // Nữ nghiên cứu viên đeo kính bảo hộ nhìn kính hiển vi; ống nghiệm đã cắm trên giá
    lab_microscope: svg(head(64, 44) + P('M53 44v14M66 38h12v7h-12zM10 100h220M24 100v42M216 100v42M60 55l-4 45l22 4v38M42 104h26M55 104v38M60 64l24 10l6-6M90 100h28M112 100V66M94 82h20M112 66L94 50l-6-4M156 84h64M156 92h64M160 84v16M216 84v16') + [166, 180, 194, 208].map(x => P(`M${x} 66v28a3 3 0 0 0 6 0v-28`)).join('')),
    // Nhân viên treo áo lên giá; áo gấp sẵn trên bàn; không có khách
    shirts_rack: svg(P('M14 26h118M24 26v116M110 26v116M14 142h20M100 142h20M178 104h56M182 104v38M230 104v38M158 62l-30-32M158 62l-14 24M10 142h220') + [38, 62, 86, 124].map(x => P(`M${x} 26v4M${x - 10} 38l10-8 10 8M${x - 10} 38h20l6 8-4 4v26h-20v-26l-4-4z`)).join('') + stand(158) + `<rect x="184" y="96" width="20" height="8"/><rect x="184" y="88" width="20" height="8"/><rect x="208" y="96" width="20" height="8"/><rect x="208" y="88" width="20" height="8"/><rect x="208" y="80" width="20" height="8"/>`),
    // Quán chưa mở: ô đang mở, ghế úp ngược trên bàn, xe đạp tựa hàng rào; không người
    cafe_umbrellas_open: svg(P('M10 142h220M174 92v50M204 92v50M234 92v50M168 100h70M168 120h70') + patio(50, 1) + patio(124, 1) + bike(178, 130)),
    // Diễn giả nói vào micro sau bục; khán giả ngồi nghe
    podium_speaker: svg(`<rect x="16" y="8" width="100" height="62" rx="3"/><circle cx="160" cy="58" r="3"/>` + P('M30 58v-14M50 58v-24M70 58v-18M90 58v-32M168 57v19M168 66l-10 10M168 66l10 10M146 76h44l-6 38h-32zM152 76l7-16') + head(168, 46) + hair(168, 46) + [22, 62, 102, 142, 182, 222].map(x => P(`M${x - 14} 150a14 14 0 0 1 28 0`) + `<circle cx="${x}" cy="126" r="9"/>`).join('')),
    // Hai phụ nữ ngồi đối diện ở bàn quán cà phê; một người đọc thực đơn
    cafe_two_women_menu: svg(head(66, 46) + hair(66, 46) + head(174, 46) + hair(174, 46) + P('M92 96h56M120 96v46M106 142h28M66 57v40h22v45M52 64v78M52 100h20M72 100v42M66 68l18-4M66 68l16 6M84 50l10 4v26l-10-4zM94 54l10-4v26l-10 4M174 57v40h-22v45M188 64v78M188 100h-20M168 100v42M174 68l-24 26M134 88h8v8h-8z')),
    // Hai công nhân khiêng ván; xe cẩu đỗ yên, móc không treo gì
    workers_board_crane: svg(hard(46, 40) + hard(128, 40) + `<rect x="22" y="52" width="130" height="6"/><circle cx="180" cy="134" r="8"/><circle cx="222" cy="134" r="8"/>` + P('M46 51v46l-12 45m12-45l12 45M128 51v46l-12 45m12-45l12 45M46 66l-8-8M46 66l8-8M128 66l-8-8M128 66l8-8M10 142h220M168 112h66v14h-66zM214 112v-18h14l4 18M186 112L232 26v34a5 5 0 1 1-5 5')),
    // Người đàn ông đứng trên thang vươn tay tới đèn trần; kệ đầy thùng
    warehouse_ladder_light: svg(head(112, 28) + P('M10 6h220M140 6v8M130 14h20l-4 8h-12zM90 142l22-58 22 58M97 122h30M105 103h15M112 39v25l-6 20M112 64l6 20M112 46l20-18M112 46l-10 14M10 142V30M70 142V30M10 60h60M10 100h60M10 140h60M170 142V30M230 142V30M170 60h60M170 100h60M170 140h60') + [[14, 42, 24, 18], [42, 46, 22, 14], [14, 82, 26, 18], [44, 84, 22, 16], [14, 122, 24, 18], [42, 124, 24, 16]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/><rect x="${x + 160}" y="${y}" width="${w}" height="${h}"/>`).join('')),
    // Sân hiên đóng cửa: ô gập lại, ghế úp ngược trên bàn; không người
    patio_umbrellas_folded: svg(P('M10 142h220') + patio(50, 0) + patio(120, 0) + patio(190, 0)),
    // Người đàn ông đội mũ cầm vòi tưới luống hoa
    man_hose_flowers: svg(stand(84) + P('M70 30h28M76 30v-10h16v10M84 62l18 16M84 62l-14 22M102 78l8-2M112 80l18 22M112 78l26 18M110 82l12 26M22 142V20M22 112h8v6M30 118q14 26 40 22q24-6 32-62M10 142h220') + [140, 160, 180, 200].map(x => P(`M${x} 142v-22`) + `<circle cx="${x}" cy="115" r="5"/>`).join('')),
    // Người đàn ông cúi buộc dây giày; xe đạp dựng chân chống bên cạnh
    man_tying_shoe: svg(head(108, 64) + P('M10 142h220M102 74L80 104l26 4v34M80 104l-6 38h-22M98 80l10 56M98 80l14 52M100 142h20l-4-8h-10zM110 134q4-6 6 0M180 130l-6 12') + bike(160, 130)),
    // Sân hiên quán cà phê chưa mở: ghế úp ngược trên bàn, ô gập; không người
    terrace_chairs_upside_down: svg(P('M10 142h220M212 142l2-14h16l2 14') + pot(222, 116) + patio(70, 0) + patio(160, 0)),
    // Phụ nữ đặt túi đồ vào cốp xe đang mở; xe đẩy đứng yên còn vài túi
    groceries_car_trunk: svg(head(76, 40) + hair(76, 40) + `<circle cx="134" cy="130" r="12"/><circle cx="208" cy="130" r="12"/><rect x="104" y="82" width="16" height="18" rx="2"/><circle cx="16" cy="138" r="4"/><circle cx="42" cy="138" r="4"/>` + P('M10 142h220M108 128v-28h22l18-22h44l22 22h18v28zM152 84h16v16h-24zM176 84h14l14 16h-28zM130 100l-16-30M107 82q5-8 10 0M76 51v26M76 77l-12 28h24zM70 105v37M82 105v37M76 62l28 22M76 62l30 14M8 96h42l-6 24h-30zM50 96l6-8M16 120v14M42 120v14M14 96v-10h12v10M30 96v-14h12v14')),
    // Thư viện: người đàn ông ngồi đọc sách ở bàn, chồng sách bên cạnh, giá sách phía sau
    library_reader: svg(head(60, 50) + `<rect x="150" y="10" width="80" height="90"/><rect x="112" y="92" width="24" height="8"/><rect x="114" y="84" width="20" height="8"/><rect x="112" y="76" width="24" height="8"/>` + P('M150 40h80M150 70h80M158 40v-24M166 40v-24M174 40v-20M194 40v-24M202 40v-22M160 70v-24M168 70v-24M188 70v-20M196 70v-24M214 70v-24M162 100v-24M178 100v-24M186 100v-22M208 100v-24M10 142h220M14 100h130M24 100v42M134 100v42M56 61v39M38 70v72M56 74l22 18M56 74l30 16M76 98l14-6 14 6M90 92v6')),
    // Đầu bếp đội mũ thái rau trên thớt; nồi trên bếp
    chef_vegetables: svg(head(60, 44) + `<rect x="84" y="94" width="56" height="6" rx="2"/><circle cx="110" cy="91" r="2"/><circle cx="104" cy="91" r="2"/>` + P('M50 34a6 6 0 0 1 2-14a8 8 0 0 1 16 0a6 6 0 0 1 2 14zM60 55v45M60 68l28 16M60 68l40 22M88 84l8 6l16 2M116 92l20-4v6zM10 100h220M20 100v42M220 100v42M160 100v-6h60v6M168 94v-24h44v24zM164 74h4M212 74h4M176 70v-4h28v4')),
    // Sân ga: hành khách đứng chờ sau vạch, đường ray trống
    platform_waiting: svg(`<rect x="150" y="8" width="70" height="26" rx="2"/><path d="M0 100h240" stroke-dasharray="6 6"/>` + P('M164 0v8M206 0v8M156 16h22M184 16h30M156 26h22M184 26h30M0 106h240v6H0M0 126h240M0 138h240') + tiny(30) + tiny(60) + tiny(92) + tiny(122) + tiny(154)),
    // Nhân viên (quay lưng) bày sách lên kệ cửa kính; thùng đã mở dưới sàn; không khách
    bookstore_window_display: svg(`<rect x="12" y="10" width="216" height="124" rx="2"/>` + head(150, 42) + P('M200 18l-18 18M212 22l-10 10M24 134v-18h30v-16h30v-16h30v50M30 116v-12h8v12M42 116v-10h8v10M60 100v-12h8v12M72 100v-10h8v10M90 84v-12h8v12M150 53v42l-8 39M150 95l8 39M150 64l-38 12M150 64l10 22M104 70h10v12h-10zM176 134v-22h34v22M176 112l-8-8M210 112l8-8')),
    // Bến cảng: thuyền buồm buộc vào cầu tàu, buồm cuộn gọn, cuộn dây trên cầu tàu; không người
    harbor_boats: svg(waves(124) + waves(138) + `<rect x="36" y="92" width="22" height="6" rx="3"/><rect x="182" y="92" width="22" height="6" rx="3"/><ellipse cx="100" cy="93" rx="9" ry="3"/><ellipse cx="100" cy="89" rx="6" ry="2"/><ellipse cx="140" cy="93" rx="9" ry="3"/>` + P('M70 96h100M70 102h100M74 88v42M120 102v28M166 88v42M6 110h58l-8 16h-42zM34 110V30M34 98h26M62 112l12-22M176 110h58l-8 16h-42zM206 110V30M206 98h-26M178 112l-12-22')),
    // Nhân viên đẩy xe cút kít chở bao đất; chậu cây xếp sẵn trên bàn
    wheelbarrow_bags: svg(P('M6 76h228M14 76v66M226 76v66M10 142h220M64 57l-6 38l-10 47M58 95l14 47M63 68l26 34M86 104l26 6M108 104h50l-10 18h-34zM118 122l-4 18M148 122l2 8') + head(66, 46) + `<circle cx="150" cy="130" r="12"/><rect x="114" y="90" width="18" height="16" rx="5"/><rect x="132" y="88" width="20" height="18" rx="5"/>` + [24, 52, 80, 108, 136, 164, 192, 216].map(x => pot(x, 64)).join(''))
  };
})();
