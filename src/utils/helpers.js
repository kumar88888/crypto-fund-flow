export const isValidAddress = (address) => /^0x[a-fA-F0-9]{40}$/.test(address);

export const shortenAddress = (address) => {
  if (!address || address.length < 12) return address;
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

export const isSuspiciousAddress = (address) => {
  return /^0x000+/.test(address) || /^0xdead/.test(address);
};

export const copyToClipboard = (text, type = 'wallet', onCopyNotification) => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      let title = 'Address Copied!';
      if (type === 'exchange') title = 'Exchange Address Copied!';
      if (type === 'suspicious') title = 'Suspicious Address Copied!';
      onCopyNotification(title, text);
    } else {
      onCopyNotification('Copy Failed', 'Could not copy address.', true);
    }
  } catch (err) {
    console.error('Failed to copy text: ', err);
    onCopyNotification('Copy Failed', 'Could not copy address to clipboard.', true);
  }
  
  document.body.removeChild(textArea);
};

export const layoutNodes = (nodes, width, height) => {
  const positions = {};
  const sourceNodes = nodes.filter(n => n.id.startsWith('source'));
  const targetNodes = nodes.filter(n => n.id.startsWith('dest'));
  
  positions['central'] = { x: width * 0.5, y: height * 0.5 };
  
  const layoutColumn = (nodeList, xPos) => {
    const step = height / (nodeList.length + 1);
    nodeList.forEach((node, i) => {
      positions[node.id] = { x: xPos, y: step * (i + 1) };
    });
  };
  
  layoutColumn(sourceNodes, width * 0.15);
  layoutColumn(targetNodes, width * 0.85);
  
  return positions;
};

export const generateVisualization = (centralAddress, nodes, links, container, onCopyNotification) => {
  if (!container) return;
  
  container.innerHTML = '';
  const width = container.clientWidth;
  const height = 600;
  const positions = layoutNodes(nodes, width, height);
  const nodeColors = { wallet: '#3b82f6', central: '#2dd4bf', exchange: '#a855f7', suspicious: '#ef4444' };
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.innerHTML = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowhead" fill="#9ca3af" /></marker></defs>`;
  
  // Draw links
  links.forEach(link => {
    const sourcePos = positions[link.source];
    const targetPos = positions[link.target];
    if (!sourcePos || !targetPos) return;
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', String(sourcePos.x));
    line.setAttribute('y1', String(sourcePos.y));
    line.setAttribute('x2', String(targetPos.x));
    line.setAttribute('y2', String(targetPos.y));
    line.setAttribute('stroke', '#4b5563');
    line.setAttribute('class', 'link');
    line.setAttribute('marker-end', 'url(#arrow)');
    svg.appendChild(line);
    
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', String((sourcePos.x + targetPos.x) / 2));
    text.setAttribute('y', String((sourcePos.y + targetPos.y) / 2 - 5));
    text.textContent = link.amount;
    text.setAttribute('class', 'transaction-label');
    svg.appendChild(text);
  });
  
  // Draw nodes
  nodes.forEach(node => {
    const pos = positions[node.id];
    if (!pos) return;
    
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'node');
    g.setAttribute('transform', `translate(${pos.x}, ${pos.y})`);
    
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', node.type === 'central' ? '30' : '20');
    circle.setAttribute('fill', nodeColors[node.type]);
    circle.setAttribute('class', 'node-circle');
    circle.setAttribute('stroke', '#f0f0f0');
    circle.setAttribute('stroke-width', '2');
    g.appendChild(circle);
    
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('dy', '0.3em');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', 'white');
    text.style.fontSize = node.type === 'central' ? '12px' : '10px';
    text.textContent = node.label;
    g.appendChild(text);
    
    if (node.type !== 'central') {
      const copyText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      copyText.setAttribute('dy', '35');
      copyText.setAttribute('class', 'copy-instruction');
      copyText.textContent = 'Click to copy';
      g.appendChild(copyText);
      
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => {
        copyToClipboard(node.address, node.type, onCopyNotification);
        g.classList.add('copy-success');
        setTimeout(() => g.classList.remove('copy-success'), 300);
      });
    }
    
    svg.appendChild(g);
  });
  
  container.appendChild(svg);
};
