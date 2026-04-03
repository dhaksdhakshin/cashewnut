import { extractDomainFromLink } from 'src/modules/contact-creation-manager/utils/extract-domain-from-link.util';

describe('extractDomainFromLink', () => {
  it('should extract domain from link', () => {
    const link = 'https://www.cashewnut.com';
    const result = extractDomainFromLink(link);

    expect(result).toBe('cashewnut.com');
  });

  it('should extract domain from link without www', () => {
    const link = 'https://cashewnut.com';
    const result = extractDomainFromLink(link);

    expect(result).toBe('cashewnut.com');
  });

  it('should extract domain from link without protocol', () => {
    const link = 'cashewnut.com';
    const result = extractDomainFromLink(link);

    expect(result).toBe('cashewnut.com');
  });

  it('should extract domain from link with path', () => {
    const link = 'https://cashewnut.com/about';
    const result = extractDomainFromLink(link);

    expect(result).toBe('cashewnut.com');
  });
});
