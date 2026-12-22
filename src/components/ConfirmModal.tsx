import styled from 'styled-components';

interface ConfirmModalProps {
  text: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  text,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Backdrop onClick={onCancel}>
      <Box onClick={(e) => e.stopPropagation()}>
        <CloseBtn type="button" onClick={onCancel}>
          ✕
        </CloseBtn>
        <Message>{text}</Message>
        <Actions>
          <YesBtn type="button" onClick={onConfirm}>
            ТАК
          </YesBtn>
          <NoBtn type="button" onClick={onCancel}>
            НІ
          </NoBtn>
        </Actions>
      </Box>
    </Backdrop>
  );
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
`;

const Box = styled.div`
  position: relative;
  width: 380px;
  max-width: calc(100% - 32px);
  padding: 44px 32px;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
  border-radius: 30px;
  box-shadow: 10px 10px 30px rgba(82, 85, 95, 0.4);
  text-align: center;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 16px;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  cursor: pointer;
`;

const Message = styled.p`
  margin: 0 0 24px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
`;

const YesBtn = styled.button`
  width: 125px;
  height: 44px;
  border: none;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors?.accentOrange || '#ff751d'};
  color: ${({ theme }) => theme.colors?.textWhite || '#ffffff'};
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors?.accentOrangeHover || '#e56310'};
  }
`;

const NoBtn = styled.button`
  width: 125px;
  height: 44px;
  border: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 16px;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors?.accentOrange || '#ff751d'};
  }
`;
